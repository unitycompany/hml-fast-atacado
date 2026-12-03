import type { CSSProperties } from 'react'

/**
 * Complementos em 3D usando as próprias fotos (recortadas em *-tex.webp):
 * - caixa: sacos e pacotes — a foto na frente e atrás, laterais na cor do produto;
 * - cilindro: balde e spray — a foto "enrolada" em faixas verticais ao redor;
 * - disco: rolos de fita vistos de frente — foto nas duas faces e borda grossa.
 * Gira igual aos perfis (mesma animação). Medidas em cqh do palco.
 */
export type Objeto = {
  forma: 'caixa' | 'cilindro' | 'disco' | 'pilha' | 'foto'
  tex: string
  /** largura/altura da foto recortada */
  prop: number
  /** cor das laterais/borda */
  lado: string
  /** cor da tampa (cilindro) */
  tampa?: string
  /** profundidade da caixa, em fração da largura */
  fundo?: number
}

const n2 = (v: number) => v.toFixed(2)

export default function Objeto3D({ o }: { o: Objeto }) {
  // cabe no palco (5:4 → largura útil ~ 95cqh, altura útil ~ 64cqh)
  const H = Math.min(64, 92 / o.prop)
  const W = H * o.prop
  const base = { '--tex': `url(${o.tex})`, '--lado': o.lado, '--tampa': o.tampa ?? o.lado } as CSSProperties

  if (o.forma === 'caixa') {
    const D = W * (o.fundo ?? 0.4)
    const f = (w: number, h: number, t: string, cls: string) => (
      <span className={`ob__f ${cls}`} style={{ width: `${n2(w)}cqh`, height: `${n2(h)}cqh`, left: `${n2(-w / 2)}cqh`, top: `${n2(-h / 2)}cqh`, transform: t }} />
    )
    return (
      <span className="ob ob--balanca" aria-hidden="true" style={base}>
        <span className="ob__sombra" style={{ width: `${n2(W * 1.4)}cqh`, top: `${n2(H / 2 + 4)}cqh` }} />
        <span className="ob__corpo">
          {f(W, H, `translateZ(${n2(D / 2)}cqh)`, 'ob__foto')}
          {f(W, H, `rotateY(180deg) translateZ(${n2(D / 2)}cqh)`, 'ob__foto')}
          {f(D, H, `rotateY(-90deg) translateZ(${n2(W / 2)}cqh)`, 'ob__lado')}
          {f(D, H, `rotateY(90deg) translateZ(${n2(W / 2)}cqh)`, 'ob__lado ob__lado--sombra')}
          {f(W, D, `rotateX(90deg) translateZ(${n2(H / 2)}cqh)`, 'ob__topo')}
          {f(W, D, `rotateX(-90deg) translateZ(${n2(H / 2)}cqh)`, 'ob__topo')}
        </span>
      </span>
    )
  }

  if (o.forma === 'pilha') {
    // 4 placas empilhadas, levemente desalinhadas, com textura de fibra
    const PW = 64, PD = 40, PT = 7
    const placa = (k: number) => {
      const y = (1.5 - k) * (PT + 0.6)
      const dx = [0, 2.4, -1.6, 1.2][k], dz = [0, -1.8, 1.4, -0.8][k]
      const f = (w: number, h: number, t: string, cls: string, key: string) => (
        <span key={key} className={`ob__f ${cls}`} style={{ width: `${n2(w)}cqh`, height: `${n2(h)}cqh`, left: `${n2(-w / 2)}cqh`, top: `${n2(-h / 2)}cqh`, transform: `translate3d(${n2(dx)}cqh, ${n2(y)}cqh, ${n2(dz)}cqh) ${t}` }} />
      )
      return [
        f(PW, PD, `rotateX(90deg) translateZ(${n2(PT / 2)}cqh)`, 'ob__la ob__la--topo', `t${k}`),
        f(PW, PD, `rotateX(-90deg) translateZ(${n2(PT / 2)}cqh)`, 'ob__la', `b${k}`),
        f(PW, PT, `translateZ(${n2(PD / 2)}cqh)`, 'ob__la ob__la--borda', `f${k}`),
        f(PW, PT, `rotateY(180deg) translateZ(${n2(PD / 2)}cqh)`, 'ob__la ob__la--borda', `a${k}`),
        f(PD, PT, `rotateY(90deg) translateZ(${n2(PW / 2)}cqh)`, 'ob__la ob__la--borda ob__lado--sombra', `d${k}`),
        f(PD, PT, `rotateY(-90deg) translateZ(${n2(PW / 2)}cqh)`, 'ob__la ob__la--borda', `e${k}`),
      ]
    }
    return (
      <span className="ob" aria-hidden="true" style={base}>
        <span className="ob__sombra" style={{ width: `${n2(PW * 1.2)}cqh`, top: `${n2(2 * (PT + 0.6) + 8)}cqh` }} />
        <span className="ob__corpo">{[0, 1, 2, 3].flatMap(placa)}</span>
      </span>
    )
  }

  if (o.forma === 'cilindro') {
    const N = 24
    const R = W / Math.PI // a foto cobre meia volta (a frente)
    const s = (2 * Math.PI * R) / N
    const faixas = Array.from({ length: N }, (_, i) => {
      const j = (((i + N / 4) % N) + N) % N
      // a metade de trás repete a foto na mesma ordem (vista por trás, lê certo)
      const slot = j % (N / 2)
      return (
        <span
          key={i}
          className="ob__f ob__faixa"
          style={{
            width: `${n2(s + 0.9)}cqh`, height: `${n2(H)}cqh`, left: `${n2(-(s + 0.9) / 2)}cqh`, top: `${n2(-H / 2)}cqh`,
            backgroundSize: `${n2(W)}cqh ${n2(H)}cqh`, backgroundPosition: `${n2(-slot * s)}cqh 0`,
            transform: `rotateY(${n2((i * 360) / N)}deg) translateZ(${n2(R)}cqh)`,
          }}
        />
      )
    })
    return (
      <span className="ob" aria-hidden="true" style={base}>
        <span className="ob__sombra" style={{ width: `${n2(R * 3)}cqh`, top: `${n2(H / 2 + 4)}cqh` }} />
        <span className="ob__corpo">
          {faixas}
          {[1, -1].map((lado) => (
            <span key={lado} className="ob__f ob__tampa" style={{ width: `${n2(2 * R)}cqh`, height: `${n2(2 * R)}cqh`, left: `${n2(-R)}cqh`, top: `${n2(-R)}cqh`, transform: `rotateX(${lado * 90}deg) translateZ(${n2(H / 2)}cqh)` }} />
          ))}
        </span>
      </span>
    )
  }

  // foto (e disco): sacos, balde, spray e fitas. A foto recortada (já em 3/4)
  // ganha espessura: a mesma silhueta repetida em camadas para trás, mais
  // escuras no miolo. Todas cabem na mesma caixa (48 x 54 cqh), para os
  // cartões ficarem do mesmo tamanho dos perfis e acessórios.
  const HD = Math.min(48, 54 / o.prop)
  const WD = HD * o.prop
  const P = Math.min(10, WD * 0.28) // profundidade
  const N = 12
  const camada = (k: number) => {
    const z = P / 2 - (k * P) / (N - 1)
    const cls = k === 0 ? '' : k === N - 1 ? ' ob__solo--costas' : ' ob__solo--miolo'
    return (
      <span
        key={k}
        className={`ob__f ob__solo${cls}`}
        style={{
          width: `${n2(WD)}cqh`, height: `${n2(HD)}cqh`, left: `${n2(-WD / 2)}cqh`, top: `${n2(-HD / 2)}cqh`,
          transform: `translateZ(${n2(z)}cqh)`,
          backfaceVisibility: 'visible',
        }}
      />
    )
  }
  return (
    <span className="ob ob--balanca" aria-hidden="true" style={base}>
      <span className="ob__sombra" style={{ width: `${n2(Math.max(WD, 24) * 1.1)}cqh`, top: `${n2(HD / 2 + 3)}cqh` }} />
      <span className="ob__corpo">{Array.from({ length: N }, (_, k) => camada(N - 1 - k))}</span>
    </span>
  )
}
