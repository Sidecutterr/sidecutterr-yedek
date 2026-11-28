import React from "react";
import { C } from "./lol";
import { Champ, ListShort } from "./liste";

// Short · 26.21 güçlenen şampiyonlar (11). Numbers: Kanal/yama_26.21.md (Riot patch notes, tr-tr), every change.
// Names from Data Dragon 16.21.1 tr_TR. Roles: probuilds.net pro games (yama_26.21.md table).
// One metin.txt line per champion, same order as CHAMPS.

const CHAMPS: Champ[] = [
  { id: "Darius", name: "Darius", title: "Noxus'un Eli", roles: ["top", "jungle"], rows: [
    { icon: "DariusCleave.png", k: "Q", name: "Biçen Balta", stat: "Bekleme süresi · son seviye", from: "5 sn", to: "4 sn", dir: "up", frac: 0.35 },
  ] },
  { id: "Sion", name: "Sion", title: "Ölü Dev", roles: ["top", "jungle"], rows: [
    { icon: "Sion.png", k: "—", name: "Taban nitelik", stat: "Seviye başına can", from: "87", to: "95", dir: "up", frac: 0.1 },
    { icon: "SionR.png", k: "R", name: "Durdurulamaz Hücum", stat: "İlk 3 sn hasar artışı", from: "%166", to: "%200", dir: "up", frac: 0.35 },
    { icon: "SionR.png", k: "R", name: "Durdurulamaz Hücum", stat: "İpucu metni", note: "Doğru SG oranı gösteriliyor", dir: "fix", frac: 0.7 },
  ] },
  { id: "Nunu", name: "Nunu ve Willump", title: "Ayrılmaz İkili", roles: ["jungle"], rows: [
    { icon: "NunuR.png", k: "R", name: "Mutlak Sıfır", stat: "Azami hasar · son seviye", from: "1275", to: "1450", dir: "up", frac: 0.35 },
  ] },
  { id: "MissFortune", name: "Miss Fortune", title: "Ödül Avcısı", roles: ["bottom"], rows: [
    { icon: "MissFortuneScattershot.png", k: "E", name: "Kurşun Yağmuru", stat: "Hasar · son seviye", from: "190", to: "210", dir: "up", frac: 0.2 },
    { icon: "MissFortuneBulletTime.png", k: "R", name: "Mermi Manyağı", stat: "Kritik vuruş hasarı", from: "%130", to: "%145", dir: "up", frac: 0.55 },
  ] },
  { id: "Ryze", name: "Ryze", title: "Rün Büyücüsü", roles: ["middle"], rows: [
    { icon: "RyzeQWrapper.png", k: "Q", name: "Aşırı Yük", stat: "İlave hareket hızı · son seviye", from: "%44", to: "%50", dir: "up", frac: 0.12 },
    { icon: "RyzeQWrapper.png", k: "Q", name: "Aşırı Yük", stat: "Akı ilave hasarı · 1. / son seviye", from: "%15 / %90", to: "%10 / %100", dir: "fix", frac: 0.35 },
    { icon: "RyzeW.png", k: "W", name: "Rün Hapsi", stat: "Yetenek gücü oranı", from: "%60", to: "%70", dir: "up", frac: 0.72 },
  ] },
  { id: "Azir", name: "Azir", title: "Kumların İmparatoru", roles: ["middle"], rows: [
    { icon: "Azir.png", k: "—", name: "Taban nitelik", stat: "Seviye başına mana", from: "40", to: "50", dir: "up", frac: 0.3 },
  ] },
  { id: "Orianna", name: "Orianna", title: "Mekanik Kız", roles: ["middle"], rows: [
    { icon: "OrianaIzunaCommand.png", k: "Q", name: "Komut: Saldır", stat: "Yetenek gücü oranı", from: "%55", to: "%60", dir: "up", frac: 0.2 },
    { icon: "OrianaDissonanceCommand.png", k: "W", name: "Komut: Uyumsuzluk", stat: "Yetenek gücü oranı", from: "%80", to: "%85", dir: "up", frac: 0.45 },
  ] },
  { id: "Taliyah", name: "Taliyah", title: "Taşların Dokuyucusu", roles: ["middle", "jungle"], rows: [
    { icon: "TaliyahE.png", k: "E", name: "Toprak Bozumu", stat: "Hasar · son seviye", from: "240", to: "250", dir: "up", frac: 0.12 },
    { icon: "TaliyahE.png", k: "E", name: "Toprak Bozumu", stat: "Patlama hasarı · son seviye", from: "85", to: "90", dir: "up", frac: 0.4 },
    { icon: "TaliyahE.png", k: "E", name: "Toprak Bozumu", stat: "Canavarlara hasar", note: "Artık canavarlara %225 hasar", dir: "up", frac: 0.7 },
  ] },
  { id: "XinZhao", name: "Xin Zhao", title: "Demacia'nın Hizmetkârı", roles: ["jungle"], rows: [
    { icon: "XinZhaoQ.png", k: "Q", name: "Üç Pençe Saldırısı", stat: "İlave saldırı gücü oranı", from: "%40", to: "%45", dir: "up", frac: 0.2 },
    { icon: "XinZhaoE.png", k: "E", name: "Yürekli Hücum", stat: "Saldırı hızı ölçeklemesi (ilave SH başına)", from: "her %5", to: "her %4", dir: "up", frac: 0.55 },
  ] },
  { id: "Velkoz", name: "Vel'Koz", title: "Hiçlik'in Gözü", roles: ["utility", "bottom"], rows: [
    { icon: "VelKoz_Passive.png", k: "P", name: "Organik Yapıbozum", stat: "Azami hasar", from: "180", to: "205", dir: "up", frac: 0.3 },
  ] },
  { id: "Zyra", name: "Zyra", title: "Dikenli Cazibe", roles: ["jungle"], rows: [
    { icon: "ZyraW.png", k: "W", name: "Aşırı Büyüme", stat: "Tohum bekleme süresi · 1. seviye", from: "18 sn", to: "16 sn", dir: "up", frac: 0.3 },
  ] },
];

export const Kisa: React.FC = () => <ListShort theme={{ patch: "26.21", label: "▲ GÜÇLENENLER", color: C.green }} champs={CHAMPS} />;
