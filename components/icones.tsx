'use client'

import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import {
  ArrowRight01Icon,
  ArrowRight02Icon,
  Building03Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  CookieIcon,
  CropIcon,
  DeliveryTruck01Icon,
  Factory01Icon,
  FavouriteIcon,
  HelpCircleIcon,
  Layers01Icon,
  Location01Icon,
  Mail01Icon,
  Mail02Icon,
  Menu01Icon,
  Note01Icon,
  PackageIcon,
  SecurityCheckIcon,
  ShoppingCart01Icon,
  SquareLock02Icon,
  Store01Icon,
  TaskDaily01Icon,
  Tick02Icon,
  UserGroupIcon,
  UserShield01Icon,
  WarehouseIcon,
  WavesIcon,
} from '@hugeicons/core-free-icons'

/**
 * Ícones do site: todos do Hugeicons (versão free, traço), num lugar só.
 * O tamanho vem do CSS de cada lugar (width/height no svg); a cor é a do texto
 * (currentColor), salvo quando `cor` é passada.
 *
 * Ficam de fora, de propósito: bandeiras do seletor de idioma, logos das redes
 * sociais (marca de cada rede), o "ATACADO" do banner e o botão-montante.
 */
export function Icone({ i, cor, traco = 1.8, className }: { i: IconSvgElement; cor?: string; traco?: number; className?: string }) {
  return <HugeiconsIcon icon={i} size={24} color={cor ?? 'currentColor'} strokeWidth={traco} className={className} aria-hidden="true" focusable="false" />
}

/* navegação */
export const Seta = () => <Icone i={ArrowRight02Icon} traco={2} />
export const Chevron = () => <Icone i={ArrowRight01Icon} traco={2} />
export const Fechar = ({ className }: { className?: string }) => <Icone i={Cancel01Icon} traco={2} className={className} />
export const Menu = ({ className }: { className?: string }) => <Icone i={Menu01Icon} traco={2} className={className} />
export const Certo = () => <Icone i={Tick02Icon} traco={2.4} />

/* conteúdo */
export const Orcamento = () => <Icone i={TaskDaily01Icon} />
export const Local = () => <Icone i={Location01Icon} />
export const Placas = ({ cor }: { cor?: string }) => <Icone i={Layers01Icon} cor={cor} />
export const Fabrica = ({ cor }: { cor?: string }) => <Icone i={Factory01Icon} cor={cor} />
export const Deposito = () => <Icone i={WarehouseIcon} />
export const Predio = () => <Icone i={Building03Icon} />
export const Pessoas = () => <Icone i={UserGroupIcon} />
export const Acabamento = ({ cor }: { cor?: string }) => <Icone i={CropIcon} cor={cor} />
export const Pacote = ({ cor }: { cor?: string }) => <Icone i={PackageIcon} cor={cor} />
export const Isolamento = ({ cor }: { cor?: string }) => <Icone i={WavesIcon} cor={cor} />
export const Ficha = () => <Icone i={Note01Icon} />
export const Carrinho = () => <Icone i={ShoppingCart01Icon} />
export const Caminhao = () => <Icone i={DeliveryTruck01Icon} />
export const Coracao = () => <Icone i={FavouriteIcon} />
export const Duvida = () => <Icone i={HelpCircleIcon} />
export const Email = () => <Icone i={Mail01Icon} />
export const Envelope = () => <Icone i={Mail02Icon} />
export const Loja = () => <Icone i={Store01Icon} />

/* políticas */
export const Privacidade = () => <Icone i={SquareLock02Icon} />
export const Termos = () => <Icone i={CheckmarkCircle02Icon} />
export const Cookies = () => <Icone i={CookieIcon} />
export const Lgpd = () => <Icone i={UserShield01Icon} />
export const Seguranca = () => <Icone i={SecurityCheckIcon} />
