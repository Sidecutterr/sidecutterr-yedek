import shutil, os, glob
KOK = "../../Kanal/yayin_paketi_v2"
H, S = "cikti/hareketli/", "cikti/statik/"
UY = [("TakipUyari", "1_Yeni_Takipci"), ("AboneUyari", "2_Yeni_Abone_8sn"), ("HediyeAboneUyari", "3_Hediye_Abonelik_8sn"),
      ("BitUyari", "4_Bit"), ("BagisUyari", "5_Bagis"), ("RaidUyari", "6_Raid")]
PANEL = ["hakkimda", "yayin-saatleri", "abone-ol", "instagram", "tiktok", "youtube", "kurallar", "komutlar", "discord"]
def cp(a, b):
    os.makedirs(os.path.dirname(b), exist_ok=True); shutil.copy2(a, b)
for plat in ("KICK", "TWITCH"):
    for s, SD in (("kilicli", "KILICLI"), ("kilicsiz", "KILICSIZ")):
        d = f"{KOK}/{plat}/{SD}"
        for m in ("Claude", "Astra", "Neon"):
            cp(f"{H}{m}-{s}-BasliyorLoop.mp4", f"{d}/1_Yayin_Ekranlari/{m}/1_Yayin_Basliyor.mp4")
            cp(f"{H}{m}-{s}-MolaLoop.mp4", f"{d}/1_Yayin_Ekranlari/{m}/2_Kisa_Mola.mp4")
            cp(f"{H}{m}-SohbetLoop.mp4", f"{d}/1_Yayin_Ekranlari/{m}/3_Sohbet.mp4")
            cp(f"{H}{m}-{s}-BittiLoop.mp4", f"{d}/1_Yayin_Ekranlari/{m}/4_Yayin_Bitti.mp4")
            cp(f"{H}{m}-{s}-Stinger.webm", f"{d}/2_Gecis/{m}/Stinger_gecis.webm")
            n = 0
            for u, ad in UY:
                if plat == "KICK" and u == "BitUyari": continue
                n += 1
                if plat == "KICK":
                    ad = f"{n}_" + ad.split("_", 1)[1].replace("Raid", "Host")
                cp(f"{H}{m}-{s}-Uyari-{u}.webm", f"{d}/3_Uyarilar/{m}/{ad}.webm")
        for a, b in (("St-Kamera169", "kamera_cercevesi_16x9"), ("St-Kamera43", "kamera_cercevesi_4x3"), ("St-Kamera11", "kamera_cercevesi_kare"),
                     ("St-EtiketTakipci", "bant_son_takipci"), ("St-EtiketAbone", "bant_son_abone")):
            cp(f"{S}{a}.png", f"{d}/4_Oyun_Ustu/{b}.png")
        k = f"{d}/5_Kanal_Sayfasi"
        cp(f"{S}St-{s}-Profil.png", f"{k}/profil_resmi.png")
        cp(f"{S}St-{s}-Offline.png", f"{k}/offline_yayin_kapali.png")
        if plat == "KICK":
            cp(f"{S}St-{s}-BannerKick.png", f"{k}/kanal_afisi_kick.png")
        else:
            from PIL import Image
            Image.open(f"{S}St-{s}-BannerKick.png").crop((0, 188, 2560, 1212)).resize((2400, 960), Image.LANCZOS).save(f"{k}/kanal_afisi_twitch.png")
        for p in PANEL:
            cp(f"{S}St-{s}-Panel-{p}.png", f"{k}/paneller/{p}.png")
        cp("../../Kanal/yayin_paketi/TWITCH/5_Kanal_Sayfasi/paneller/panel_yazilari.md", f"{k}/paneller/panel_yazilari.md")
        e = f"cikti/emote_{s}/"
        for f in glob.glob(e + "*.png"):
            ad = os.path.basename(f); boy = ad.rsplit("_", 1)[1][:-4]
            if "rozet" in ad:
                if plat == "TWITCH" or boy == "72": cp(f, f"{d}/6_Emote_ve_Rozet/abone_rozeti/{ad}")
            else:
                if (plat == "KICK" and boy == "500") or (plat == "TWITCH" and boy in ("112", "56", "28")):
                    cp(f, f"{d}/6_Emote_ve_Rozet/emote/{ad}")
for f in glob.glob("maskot/kilic*/k*_*.png"):
    if not os.path.basename(f).startswith("_"): cp(f, f"{KOK}/_Maskot/{os.path.basename(f).replace('k0_', 'kilicsiz_').replace('k1_', 'kilicli_')}")
for f in ("cikti/kiyas_3model_kilicli.mp4", "cikti/kiyas_3model_kilicsiz.mp4"):
    cp(f, f"{KOK}/_Onizleme/{os.path.basename(f)}")
for m in ("Claude", "Astra", "Neon"):
    for u, ad in UY:
        cp(f"{H}{m}-kilicli-Ornek-{u}.webm", f"{KOK}/_Onizleme/uyarilar_ornek_isimli/{m}/{ad}.webm")
print("ok")
