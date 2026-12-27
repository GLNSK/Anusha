import type { ComponentType } from 'react'
import type { PageProps } from './types'
import { SecretWorld, LetterBefore, Meet, Sides } from './Intro'
import { Gallery, Scrapbook, Little50 } from './Photos'
import { Reasons100 } from './Hundred'
import { Admire, Smart, Trouble, Softer, Listener } from './Essays'
import { Convo, Rulebook, Timeline, Quiz, Forecast } from './Us'
import { OpenWhen, Letters, Remember, Compliments, WishJar } from './Comfort'
import { IceCream, Garden, Lilies, WishingSky } from './Gardens'
import { Awards, CakePage, FinalLetter, SurpriseSky } from './Celebration'

export const PAGES: Record<string, ComponentType<PageProps>> = {
  secret: SecretWorld, letter: LetterBefore, meet: Meet, sides: Sides, gallery: Gallery, scrapbook: Scrapbook, little50: Little50, reasons: Reasons100,
  admire: Admire, smart: Smart, trouble: Trouble, softer: Softer, listener: Listener, convo: Convo, rules: Rulebook, timeline: Timeline, quiz: Quiz, forecast: Forecast,
  openwhen: OpenWhen, letters: Letters, remember: Remember, compliments: Compliments, wishjar: WishJar, icecream: IceCream, garden: Garden, lilies: Lilies, sky: WishingSky,
  awards: Awards, cake: CakePage, final: FinalLetter, surprise: SurpriseSky,
}
