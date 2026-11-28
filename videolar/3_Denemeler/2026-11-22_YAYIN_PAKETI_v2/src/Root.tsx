import React from "react";
import { Composition, Still } from "remotion";
import { BannerKick, Etiket, Kamera, Offline, Panel, PANELLER, Profil } from "./Statik";
import * as C from "./claude/Sahneler";
import * as A from "./astra/Sahneler";
import * as N from "./neon/Sahneler";

const MODELLER: [string, any][] = [["Claude", C], ["Astra", A], ["Neon", N]];
const SETLER = ["kilicli", "kilicsiz"] as const;

export const RemotionRoot: React.FC = () => (
  <>
    {SETLER.map((s) => (
      <React.Fragment key={"st" + s}>
        {PANELLER.map((pn, i) => (
          <Still key={pn.id} id={`St-${s}-Panel-${pn.id}`} component={() => <Panel i={i} set={s} />} width={640} height={200} />
        ))}
        <Still id={`St-${s}-Profil`} component={() => <Profil set={s} />} width={800} height={800} />
        <Still id={`St-${s}-BannerKick`} component={() => <BannerKick set={s} />} width={2560} height={1400} />
        <Still id={`St-${s}-Offline`} component={() => <Offline set={s} />} width={1920} height={1080} />
      </React.Fragment>
    ))}
    <Still id="St-Kamera169" component={() => <Kamera icW={640} icH={360} />} width={680} height={420} />
    <Still id="St-Kamera43" component={() => <Kamera icW={480} icH={360} />} width={520} height={420} />
    <Still id="St-Kamera11" component={() => <Kamera icW={400} icH={400} />} width={440} height={460} />
    <Still id="St-EtiketTakipci" component={() => <Etiket yazi="SON TAKİPÇİ" />} width={620} height={90} />
    <Still id="St-EtiketAbone" component={() => <Etiket yazi="SON ABONE" />} width={620} height={90} />
    {MODELLER.map(([ad, m]) => (
      <React.Fragment key={ad}>
        {SETLER.map((s) => (
          <React.Fragment key={s}>
            <Composition id={`${ad}-${s}-Stinger`} component={() => <m.Stinger set={s} />} width={1920} height={1080} fps={30} durationInFrames={45} />
            <Composition id={`${ad}-${s}-BasliyorLoop`} component={() => <m.BasliyorLoop set={s} />} width={1920} height={1080} fps={30} durationInFrames={300} />
            <Composition id={`${ad}-${s}-MolaLoop`} component={() => <m.MolaLoop set={s} />} width={1920} height={1080} fps={30} durationInFrames={300} />
            <Composition id={`${ad}-${s}-BittiLoop`} component={() => <m.BittiLoop set={s} />} width={1920} height={1080} fps={30} durationInFrames={300} />
            {(m.UYARILAR as any[]).map((u) => (
              <React.Fragment key={u.id}>
                <Composition id={`${ad}-${s}-Uyari-${u.id}`} component={() => <m.Uyari etiket={u.etiket} poz={u.poz} kare={u.kare} set={s} isim="" />} width={1200} height={500} fps={30} durationInFrames={u.kare} />
                <Composition id={`${ad}-${s}-Ornek-${u.id}`} component={() => <m.Uyari etiket={u.etiket} poz={u.poz} kare={u.kare} set={s} isim="sidecutterr_izleyici" />} width={1200} height={500} fps={30} durationInFrames={u.kare} />
              </React.Fragment>
            ))}
          </React.Fragment>
        ))}
        <Composition id={`${ad}-SohbetLoop`} component={m.SohbetLoop} width={1920} height={1080} fps={30} durationInFrames={300} />
      </React.Fragment>
    ))}
  </>
);
