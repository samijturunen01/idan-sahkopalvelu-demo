/**
 * PROJECT WIRING: layout, 404 page and route id → page component (src/routes.ts).
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { Company } from '../pages/Company'
import { Contact } from '../pages/Contact'
import { Faq } from '../pages/Faq'
import { Home } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { Privacy } from '../pages/Privacy'
import { Services } from '../pages/Services'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound
/** Route id → page component (every page route needs one). */
export const pages: Record<string, ComponentType> = {
  home: Home,
  services: Services,
  faq: Faq,
  company: Company,
  contact: Contact,
  privacy: Privacy,
}
