import React from "react";
import { C } from "./lol";
import { Champ, ListShort } from "./liste";

// Short · 26.21 zayıflayan şampiyonlar (11). List and order: Riot's patch summary image (Kanal/araclar/yama_notu/gorsel/26-21_tr_ozet.png).
// Numbers: Kanal/yama_26.21.md (Riot patch notes, tr-tr), every change incl. bug fixes. Names: Data Dragon 16.21.1 tr_TR.
// Roles: probuilds.net pro games. One metin.txt line per champion (Locke takes two), same order as CHAMPS.

const CHAMPS: Champ[] = [
  { id: "Caitlyn", name: "Caitlyn", title: "Piltover Şerifi", roles: ["bottom"], stamp: "AYLARDIR ÇOK SEÇİLİYORDU", rows: [
    { icon: "Caitlyn_Headshot.png", k: "P", name: "Tam Kafadan", stat: "Azami hasar (SG)", from: "%100", to: "%80", dir: "down", frac: 0.25 },
    { icon: "CaitlynQ.png", k: "Q", name: "Piltover Silahı", stat: "Taban hasar · son seviye", from: "210", to: "230", dir: "up", frac: 0.62 },
  ] },
  { id: "Jinx", name: "Jinx", title: "Delifişek", roles: ["bottom"], rows: [
    { icon: "Jinx.png", k: "—", name: "Taban nitelik", stat: "Seviye başına saldırı gücü", from: "3,25", to: "3", dir: "down", frac: 0.2 },
    { icon: "Jinx.png", k: "—", name: "Taban nitelik", stat: "Taban can", from: "630", to: "610", dir: "down", frac: 0.5 },
  ] },
  { id: "LeeSin", name: "Lee Sin", title: "Kör Keşiş", roles: ["jungle"], rows: [
    { icon: "LeeSinWOne.png", k: "W", name: "Koruma Güdüsü", stat: "Bekleme süresi", from: "7 sn", to: "8 sn", dir: "down", frac: 0.1 },
    { icon: "LeeSinR.png", k: "R", name: "Ejderhanın Gazabı", stat: "Tekme ve çarpışma hasarı · son seviye", from: "625", to: "550", dir: "down", frac: 0.38 },
    { icon: "LeeSinEOne.png", k: "E", name: "Fırtına", stat: "Hata düzeltmesi", note: "Sonradan gizlenen görünmezleri açmıyor", dir: "fix", frac: 0.7 },
  ] },
  { id: "Locke", name: "Locke", title: "Kefaretin Külleri", roles: ["middle"], lines: 2, rows: [
    { icon: "Locke.png", k: "—", name: "Taban nitelik", stat: "Seviye başına mana", from: "70", to: "60", dir: "down", frac: 0.15 },
    { icon: "LockeW.png", k: "W", name: "Ruh Yangını", stat: "Mana bedeli · son seviye", from: "70", to: "80", dir: "down", frac: 0.4 },
    { icon: "LockeW.png", k: "W", name: "Ruh Yangını", stat: "Depoladığı gri can (seviyeye göre)", from: "40-200", to: "20-200", dir: "down", frac: 0.68 },
    { icon: "LockeW.png", k: "W", name: "Ruh Yangını", stat: "Depoladığı mevcut can", from: "450", to: "500", dir: "up", frac: 0.12, part: 1 },
    { icon: "LockeE.png", k: "E", name: "Külgezen", stat: "Işınlanma hasarı · son seviye", from: "80", to: "100", dir: "up", frac: 0.4, part: 1 },
    { icon: "LockeQ.png", k: "Q", name: "Ayin Çivisi", stat: "Kullanılmayan yük iadesi", from: "%20-35", to: "%10-40", dir: "fix", frac: 0.7, part: 1 },
  ] },
  { id: "Nidalee", name: "Nidalee", title: "Yabani Avcı", roles: ["jungle"], rows: [
    { icon: "Bushwhack.png", k: "W", name: "Atıl", stat: "Hasar · son seviye", from: "190", to: "170", dir: "down", frac: 0.12 },
    { icon: "PrimalSurge.png", k: "E", name: "İlkel Güdü", stat: "Saldırı hızı · son seviye", from: "%70", to: "%60", dir: "down", frac: 0.4 },
    { icon: "JavelinToss.png", k: "Q", name: "Mızrak Atışı", stat: "Hata düzeltmesi", note: "Azami menzilde büyü kalkanını aşmıyor", dir: "fix", frac: 0.7 },
  ] },
  { id: "Qiyana", name: "Qiyana", title: "Elementlerin İmparatoriçesi", roles: ["jungle"], rows: [
    { icon: "QiyanaQ.png", k: "Q", name: "Elementlerin Öfkesi", stat: "Hasar · son seviye", from: "200", to: "190", dir: "down", frac: 0.3 },
  ] },
  { id: "Rammus", name: "Rammus", title: "Zırhlı Armadillo", roles: ["top", "jungle"], stamp: "TAMAM? TAMAM.", rows: [
    { icon: "DefensiveBallCurl.png", k: "W", name: "Tortop", stat: "İlave zırh · son seviye", from: "47", to: "45", dir: "down", frac: 0.25 },
    { icon: "DefensiveBallCurl.png", k: "W", name: "Tortop", stat: "Zırh ve büyü direnci oranı", from: "%60", to: "%50", dir: "down", frac: 0.5 },
  ] },
  { id: "Tristana", name: "Tristana", title: "Yaman Topçu", roles: ["bottom"], rows: [
    { icon: "TristanaQ.png", k: "Q", name: "Seri Ateş", stat: "Saldırı hızı · 1. seviye", from: "%60", to: "%40", dir: "down", frac: 0.3 },
  ] },
  { id: "Viktor", name: "Viktor", title: "Sihrin Elçisi", roles: ["middle", "bottom"], rows: [
    { icon: "Viktor.png", k: "—", name: "Taban nitelik", stat: "Hareket hızı", from: "335", to: "330", dir: "down", frac: 0.15 },
    { icon: "ViktorQ.png", k: "Q", name: "Güç Aktarımı", stat: "Kalkan · azami", from: "140", to: "130", dir: "down", frac: 0.5 },
  ] },
  { id: "MonkeyKing", name: "Wukong", title: "Maymun Kral", roles: ["jungle"], rows: [
    { icon: "WukongP.png", k: "P", name: "Taş Deri", stat: "Yük başına zırh", from: "6 - 10", to: "4,5 - 10", dir: "down", frac: 0.2 },
    { icon: "MonkeyKing.png", k: "—", name: "Taban nitelik", stat: "Can yenilenmesi (5 sn)", from: "3,5", to: "5,5", dir: "up", frac: 0.6 },
  ] },
  { id: "Yone", name: "Yone", title: "Unutulmayan Kılıç", roles: ["middle"], rows: [
    { icon: "YoneQ.png", k: "Q", name: "Ölümcül Çelik", stat: "Saldırı gücü oranı", from: "%110", to: "%105", dir: "down", frac: 0.3 },
  ] },
];

export const Kisa: React.FC = () => <ListShort theme={{ patch: "26.21", label: "▼ ZAYIFLAYANLAR", color: C.red }} champs={CHAMPS} />;
