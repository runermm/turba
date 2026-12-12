import { defineMessages, klCase } from "../core";

/** `/velkommen` — the newcomer's welcome screen (OSO-974). The group rows are `invitations`'. */
export default defineMessages({
  da: {
    title: "Velkommen til Turba",
    intro: "Turba er fællesskaber tæt på dig. Find en gruppe at være med i — eller se dig omkring først.",
    invitedBy: (name: string) => `${name} inviterede dig`,
    recommends: (name: string) => `${name} anbefaler disse grupper`,
    findMore: "Find flere fællesskaber",
    search: "Søg i Turba",
    explore: "Udforsk grupper",
    continue: "Videre til forsiden",
  },
  en: {
    title: "Welcome to Turba",
    intro: "Turba is communities close to you. Find a group to join — or look around first.",
    invitedBy: (name) => `${name} invited you`,
    recommends: (name) => `${name} recommends these groups`,
    findMore: "Find more communities",
    search: "Search Turba",
    explore: "Explore groups",
    continue: "Continue to the front page",
  },
  kl: {
    title: "Turba-mut tikilluarit",
    intro: "Turba peqatigiiffiuvoq ilinnut qanittoq. Eqimattamik peqataaffissannik nassaarit - imaluunniit misissuigallarit.",
    invitedBy: (name) => `${klCase(name, "-p", "-ip")} qaaqquaatit`,
    recommends: (name) => `${klCase(name, "-p", "-ip")} eqimattat makku inassutigai`,
    findMore: "Peqatigiiffinnik amerlanerusunik nassaarit",
    search: "Turba-mi ujarlerit",
    explore: "Eqimattat misissukkit",
    continue: "Saqqaamut ingerlaqqigit",
  },
  nb: {
    title: "Velkommen til Turba",
    intro: "Turba er fellesskap nær deg. Finn en gruppe å være med i, eller se deg rundt først.",
    invitedBy: (name: string) => `${name} inviterte deg`,
    recommends: (name: string) => `${name} anbefaler disse gruppene`,
    findMore: "Finn flere fellesskap",
    search: "Søk i Turba",
    explore: "Utforsk grupper",
    continue: "Videre til forsiden",
  },
});
