import type { CSSProperties } from 'react'

/**
 * Acessórios Vertex em 3D (só CSS). Cada peça é uma seção transversal
 * (linhas em "u" = cqh do palco) puxada ao longo do comprimento: cada trecho
 * da seção vira uma face. A malha de fibra de vidro é uma face translúcida
 * quadriculada. A fita R131 é um rolo (círculo puxado curto + tampas).
 * Gira igual aos perfis Max Steel (mesma animação .pf__corpo).
 */
export type Modelo = 'cantoneira' | 'junta' | 'pingadeira-piso' | 'pingadeira-platibanda' | 'tabica' | 'rolo' | 'rolo-la' | 'rolo-pet'

type Ponto = [number, number] // [y, z] — y para baixo
type Traco = { pts: Ponto[]; tipo: 'pvc' | 'malha' | 'metal' | 'fita'; fechado?: boolean }

const SECOES: Record<Exclude<Modelo, 'rolo' | 'rolo-la' | 'rolo-pet'>, Traco[]> = {
  // cantoneira com tela: L de PVC + abas de malha nas duas faces
  cantoneira: [
    { tipo: 'pvc', pts: [[-12, 0], [0, 0], [0, 12]] },
    { tipo: 'malha', pts: [[-30, 0], [-12, 0]] },
    { tipo: 'malha', pts: [[0, 12], [0, 30]] },
  ],
  // junta de dilatação: canaleta em U no meio, abas e malha dos dois lados
  junta: [
    { tipo: 'pvc', pts: [[0, -16], [0, -6], [7, -4], [7, 4], [0, 6], [0, 16]] },
    { tipo: 'malha', pts: [[0, -34], [0, -16]] },
    { tipo: 'malha', pts: [[0, 16], [0, 34]] },
  ],
  // pingadeira piso/parede: perna vertical + bico pingadeira + malha para cima
  'pingadeira-piso': [
    { tipo: 'pvc', pts: [[-12, 0], [0, 0], [4, 9], [8, 9]] },
    { tipo: 'malha', pts: [[-32, 0], [-12, 0]] },
  ],
  // pingadeira de platibanda: L com bico na ponta de baixo + malha nas duas faces
  'pingadeira-platibanda': [
    { tipo: 'pvc', pts: [[-12, 0], [0, 0], [0, 12], [5, 15]] },
    { tipo: 'malha', pts: [[-30, 0], [-12, 0]] },
    { tipo: 'malha', pts: [[0, 12], [0, 26]] },
  ],
  // tabica lisa: perfil em "F" metálico branco
  tabica: [
    { tipo: 'metal', pts: [[-12, 0], [0, 0], [0, 10], [5, 10]] },
    { tipo: 'metal', pts: [[-12, 0], [-12, 5]] },
  ],
}

function circulo(r: number, n = 20): Ponto[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / n) * Math.PI * 2
    return [Math.sin(a) * r, Math.cos(a) * r]
  })
}

/** Centraliza a seção na origem (pela caixa que a contém). */
function centrar(tracos: Traco[]): Traco[] {
  const ys = tracos.flatMap((t) => t.pts.map((p) => p[0]))
  const zs = tracos.flatMap((t) => t.pts.map((p) => p[1]))
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2
  const cz = (Math.min(...zs) + Math.max(...zs)) / 2
  return tracos.map((t) => ({ ...t, pts: t.pts.map(([y, z]) => [y - cy, z - cz] as Ponto) }))
}

function faces(tracos: Traco[]) {
  const out: { estilo: CSSProperties; tipo: Traco['tipo']; k: string }[] = []
  tracos.forEach((t, ti) => {
    for (let i = 0; i < t.pts.length - 1; i++) {
      const [y1, z1] = t.pts[i]
      const [y2, z2] = t.pts[i + 1]
      const dy = y2 - y1, dz = z2 - z1
      const w = Math.hypot(dy, dz)
      if (w < 0.01) continue
      const ang = Math.atan2(dz, dy)
      out.push({
        k: `${ti}-${i}`,
        tipo: t.tipo,
        estilo: {
          height: `${(w + 0.4).toFixed(2)}cqh`,
          top: `${(-(w + 0.4) / 2).toFixed(2)}cqh`,
          transform: `translateY(${((y1 + y2) / 2).toFixed(2)}cqh) translateZ(${((z1 + z2) / 2).toFixed(2)}cqh) rotateX(${ang.toFixed(4)}rad)`,
        },
      })
    }
  })
  return out
}

export default function Modelo3D({ modelo }: { modelo: Modelo }) {
  if (modelo === 'rolo' || modelo === 'rolo-la' || modelo === 'rolo-pet') {
    // fita: rolo curto com tubo de papelão; lãs: rolo grande e comprido, miolo fino
    const fita = modelo === 'rolo'
    const R = fita ? 17 : 21, r = fita ? 6 : 3
    const casca = faces([{ tipo: 'fita', pts: circulo(R, fita ? 22 : 26) }])
    const miolo = faces([{ tipo: 'pvc', pts: circulo(r, 12) }])
    return (
      <span className={`pf md md--rolo md--${modelo}`} aria-hidden="true" style={{ '--R': `${R}cqh`, '--r': `${r}cqh` } as CSSProperties}>
        <span className="pf__sombra" />
        <span className="pf__corpo">
          {casca.map((f) => <span key={'c' + f.k} className="md__f md__f--fita" style={f.estilo} />)}
          {miolo.map((f) => <span key={'m' + f.k} className="md__f md__f--miolo" style={f.estilo} />)}
          <span className="md__tampa md__tampa--a" />
          <span className="md__tampa md__tampa--b" />
        </span>
      </span>
    )
  }
  const lista = faces(centrar(SECOES[modelo]))
  return (
    <span className={`pf md md--${modelo}`} aria-hidden="true">
      <span className="pf__sombra" />
      <span className="pf__corpo">
        {lista.map((f) => <span key={f.k} className={`md__f md__f--${f.tipo}`} style={f.estilo} />)}
      </span>
    </span>
  )
}
