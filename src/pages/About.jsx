import React, { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Award, Camera, ZoomIn } from "lucide-react";
import poetImage from "../assets/images/bhakti.jpg";
import award1Image from "../assets/images/school-poetry-award.jpg";
import award2Image from "../assets/images/district-literature-meet.jpg";
import award3Image from "../assets/images/balkavi-award.jpg";
import akashvaniImage from "../assets/images/akashvaniImage.jpeg";
import kalakunjImage from "../assets/images/kalakunjImage.jpeg";
import indiaBookImage from "../assets/images/indiaBookImage.jpeg";
import indiaBookBoxImage from "../assets/images/indiaBookBoxImage.jpeg";
import vishwasPatilImage from "../assets/images/vishwasPatilImage.jpeg";
import dalviSirImage from "../assets/images/dalviSirImage.jpeg";
import makarandPatilImage from "../assets/images/makarandPatilImage.jpeg";
import newsLetter1Image from "../assets/images/newsLetter1Image.jpeg";
import newsLetter2Image from "../assets/images/newsLetter2Image.jpeg";
import newsLetter3Image from "../assets/images/newsLetter3Image.jpeg";
import newsLetter4Image from "../assets/images/newsLetter4Image.jpeg";
import newsLetter5Image from "../assets/images/newsLetter5Image.jpeg";
import newsLetter6Image from "../assets/images/newsLetter6Image.jpeg";
import newsLetter7Image from "../assets/images/newsLetter7Image.jpeg";
import newsLetter8Image from "../assets/images/newsLetter8Image.jpeg";
import newsLetter9Image from "../assets/images/newsLetter9Image.jpeg";
import newsLetter10Image from "../assets/images/newsLetter10Image.jpeg";
import newsLetter11Image from "../assets/images/newsLetter11Image.jpeg";
import newsLetter12Image from "../assets/images/newsLetter12Image.jpeg";
import laxmanGaikwadImage from "../assets/images/laxmanGaikwadImage.jpeg";
import thanedarImage from "../assets/images/thanedarImage.jpeg";
import namdevKoliImage from "../assets/images/namdevKoliImage.jpeg";

const awards = [
  {
    title: "India Book of Records विश्वविक्रम",
    badge: "World Record",
    image: indiaBookBoxImage,
    alt: "India Book of Records Certificate and Gift Box",
    description:
      "इयत्ता ७ वी मध्ये शिक्षण घेत असताना मराठी साहित्य क्षेत्रात सर्वाधिक कविता लेखन करून India Book of Records मध्ये विश्वविक्रम नोंदवला. हा माझ्या आयुष्यातील अत्यंत अभिमानाचा क्षण आहे.",
  },
  {
    title: "शिक्षण मंत्र्यांकडून कौतुक",
    badge: "State Honor",
    image: indiaBookImage,
    alt: "INDIA BOOK OF RECORDS AWARD",
    description:
      "कमी वयातील कवयित्री म्हणून India Book of Records मध्ये नोंद झाल्याबद्दल मा. ना. दादाजी भुसे साहेब, शिक्षण मंत्री, महाराष्ट्र राज्य यांच्या हस्ते सन्मानित होण्याचा मान मला मिळाला. हा क्षण माझ्यासाठी खूप अभिमानाचा आणि प्रेरणादायी आहे.",
  },
  {
    title: "अखिल भारतीय मराठी साहित्य संमेलनातील पुस्तक प्रकाशन",
    badge: "Book Launch",
    image: kalakunjImage,
    alt: "KALAKUNJ BOOK PUBLICATION",
    description:
      "सातारा येथे भरलेल्या ९९ व्या अखिल भारतीय मराठी साहित्य संमेलनात माझ्या “कलाकुंज” या कवितासंग्रहाचे ना. शिवेंद्रसिंह राजे भोसले यांच्या शुभहस्ते प्रकाशन झाले. हा माझ्या काव्यप्रवासातील एक महत्त्वाचा टप्पा ठरला.",
  },
  {
    title: "आकाशवाणीमधील मुलाखत",
    badge: "Radio Feature",
    image: akashvaniImage,
    alt: "AKASHVANI INTERVIEW",
    description:
      "माझी मुलाखत आकाशवाणी, अहिल्यानगर केंद्रावरील “बालमेळा” या कार्यक्रमात प्रसारित झाली. या कार्यक्रमात मी माझ्या स्वरचित कविता सादर केल्या. आकाशवाणीवरील हा माझ्यासाठी अविस्मरणीय अनुभव होता.",
  },
  {
    title: "जागतिक विश्वविक्रम",
    badge: "Wonder Book",
    image: award1Image,
    alt: "जागतिक विश्वविक्रम",
    description:
      "ज्ञानवर्धिनी विद्या प्रसारक मंडळ आयोजित, बालकवी यांच्या स्वरचित कवितांचे अहोरात्र २५ तास सादरीकरण करून वंडर बुक ऑफ वर्ल्ड रेकॉर्ड, लंडन या मध्ये नोंद झाली.",
  },
  {
    title: "कविता वेबसाईटचे प्रकाशन",
    badge: "Launch",
    image: award2Image,
    alt: "कविता वेबसाईटचे प्रकाशन",
    description:
      "स्वरचित कवितांच्या वेबसाईटचे प्रकाशन (उद्घाटन) सिने अभिनेत्री ऋग्वेदी प्रधान यांच्या शुभहस्ते.",
  },
  {
    title: "मा. मकरंद आबा पाटील यांना “कलाकुंज” भेट",
    badge: "Meeting",
    image: makarandPatilImage,
    alt: "Book Presented to Makarand Patil Sir",
    description:
      "मदत व पुनर्वसन मंत्री, महाराष्ट्र राज्य मा. मकरंद आबा पाटील सरांना माझा “कलाकुंज” हा कवितासंग्रह भेट देण्याचा मान मिळाला. हा माझ्यासाठी अत्यंत आनंदाचा व अभिमानाचा क्षण होता.",
  },
  {
    title: '"कलाकुंज" प्रास्तविका संदर्भात भेट',
    badge: "Guidance",
    image: dalviSirImage,
    alt: "Meeting with Chandrakant Dalvi Sir",
    description:
      'रयत शिक्षण संस्थेचे चेअरमन व रिटायर्ड आय.ए.एस. ऑफिसर मा. चंद्रकांतजी दळवी साहेब यांची "कलाकुंज" या कवितासंग्रहाच्या प्रास्तविकेसंदर्भात भेट घेण्याची संधी मिळाली. हा माझ्यासाठी अत्यंत मार्गदर्शक व प्रेरणादायी अनुभव होता.',
  },
  {
    title: "साहित्यिक विश्वासजी पाटील साहेब यांच्यासोबत",
    badge: "Literature",
    image: vishwasPatilImage,
    alt: "With Vishwas Patil",
    description:
      "प्रसिद्ध साहित्यिक व कवी मा. श्री विश्वासजी पाटील साहेब यांची भेट घेण्याचा आणि त्यांच्यासोबत साहित्यसंवाद साधण्याचा अविस्मरणीय योग आला. हा माझ्यासाठी प्रेरणादायी क्षण होता.",
  },
  {
    title: "साहित्यिक लक्ष्मणजी गायकवाड सर यांच्यासोबत",
    badge: "Literature",
    image: laxmanGaikwadImage,
    alt: "With Laxman Gaikwad",
    description:
      "“उचल्या” कादंबरीचे लेखक मा. श्री लक्ष्मणजी गायकवाड सर यांची भेट घेण्याचा आणि त्यांच्यासोबत साहित्यसंवाद साधण्याचा अविस्मरणीय योग आला. हा माझ्यासाठी अत्यंत प्रेरणादायी अनुभव होता.",
  },
  {
    title: "श्री. श्रीनिवास ठाणेदार सर यांच्यासोबत",
    badge: "Interaction",
    image: thanedarImage,
    alt: "With Srinivas Thanedar Sir",
    description:
      "U.S. येथील पहिले मराठी खासदार व प्रसिद्ध साहित्यिक श्री. श्रीनिवास ठाणेदार सर यांची भेट घेण्याचा योग आला. त्यांच्याशी साहित्य, शिक्षण आणि प्रेरणादायी प्रवासाबद्दल संवाद साधण्याची संधी मिळाली. हा माझ्यासाठी अत्यंत प्रेरणादायी क्षण होता.",
  },
  {
    title: "कवी नामदेवजी कोळी सर यांच्यासोबत",
    badge: "Poetry",
    image: namdevKoliImage,
    alt: "With Namdev Koli",
    description:
      "प्रसिद्ध कवी श्री. नामदेवजी कोळी सर यांची भेट घेण्याची संधी मिळाली. त्यांच्याशी साहित्य, कविता आणि लेखन प्रवासाबद्दल संवाद साधण्याचा हा माझ्यासाठी प्रेरणादायी अनुभव होता.",
  },
  {
    title: "SHARDA'S STAR AWARD",
    badge: "School Honor",
    image: award3Image,
    alt: "SHARDA'S STAR AWARD",
    description: "शारदा इंग्लिश मिडियम स्कूल २०२४-२५ चा SHARDA'S STAR AWARD (2025)",
  },
];

const galleryPhotos = [
  { id: 1, src: newsLetter1Image, alt: "Newspaper Coverage 1" },
  { id: 2, src: newsLetter2Image, alt: "Newspaper Coverage 2" },
  { id: 3, src: newsLetter3Image, alt: "Media Coverage 3" },
  { id: 4, src: newsLetter4Image, alt: "Media Coverage 4" },
  { id: 5, src: newsLetter5Image, alt: "Media Coverage 5" },
  { id: 6, src: newsLetter6Image, alt: "Media Coverage 6" },
  { id: 7, src: newsLetter7Image, alt: "Media Coverage 7" },
  { id: 8, src: newsLetter8Image, alt: "Media Coverage 8" },
  { id: 9, src: newsLetter9Image, alt: "Media Coverage 9" },
  { id: 10, src: newsLetter10Image, alt: "Media Coverage 10" },
  { id: 11, src: newsLetter11Image, alt: "Media Coverage 11" },
  { id: 12, src: newsLetter12Image, alt: "Media Coverage 12" },
];

const About = () => {
  // lightboxState: { items: [{ src, alt, caption }], index: number } | null
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (items, index) => {
    setLightbox({ items, index });
  };

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const showPrev = useCallback(() => {
    setLightbox((prev) => {
      if (!prev) return null;
      const nextIndex = (prev.index - 1 + prev.items.length) % prev.items.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  const showNext = useCallback(() => {
    setLightbox((prev) => {
      if (!prev) return null;
      const nextIndex = (prev.index + 1) % prev.items.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [lightbox, closeLightbox, showPrev, showNext]);

  const activePhoto = lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
      {/* ═══════════════ BIO PROFILE ═══════════════ */}
      <section className="bg-paper-card border border-paper-border rounded-2xl p-6 sm:p-10 shadow-paper">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            About the Poet
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex justify-center">
            <div className="w-56 sm:w-64 aspect-[4/5] rounded-2xl overflow-hidden border border-paper-border bg-paper-warm shadow-sm">
              <img
                src={poetImage}
                alt="रेवती संदिप चव्हाण"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="text-center">
              <h1
                className="font-serif text-3xl sm:text-4xl font-bold"
                style={{ color: "#7A1F2B" }}
              >
                रेवती संदिप चव्हाण
              </h1>
              <p className="text-sm sm:text-base font-medium text-accent mt-1">
                कवयित्री • तरुण लेखिका • “कलाकाव्यकुंज” काव्यसंग्रह
              </p>
            </div>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed">
              <p>
                मी रेवती संदिप चव्हाण, १४ वर्षांची एक उत्साही कवयित्री. लहानपणापासूनच कविता, गोष्टी आणि ललित लेखनाची आवड मनात रुजली आहे. माझ्या भावनांना शब्दरूप देण्याचे एक माध्यम म्हणून मी कविता लेखनाकडे वळले आहे.
              </p>
              <p>
                माझ्या कवितांमध्ये सहजता आणि संवेदनशीलता प्रतिबिंबित होते. निसर्गाचे सौंदर्य, मानवी संबंधांची गुंतागुंत आणि जीवनातील दैनंदिन गोष्टींमधील अदृश्य सौंदर्य शोधून त्यांना शब्दांद्वारे जिवंत करण्याचा प्रयत्न मी करते.
              </p>
            </div>

            <blockquote className="mt-6 pl-4 border-l-2 border-accent font-serif italic text-lg sm:text-xl text-ink">
              “शब्दांच्या जादूमध्ये, मी माझा आत्मा शोधते.”
            </blockquote>

            <p className="mt-5 text-sm sm:text-base text-ink-muted leading-relaxed">
              अनेक प्रसिद्ध मराठी कवींच्या लेखनातून प्रेरणा घेत, मी माझी स्वतःची अभिव्यक्ती शैली विकसित करण्याचा प्रयत्न करत आहे. माझे स्वप्न आहे की माझ्या कविता केवळ आजच्या वाचकांना नव्हे तर पुढील पिढीलाही प्रेरणा देतील आणि मराठी साहित्यात एक अनमोल ठेवा ठरतील.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════ AWARDS & HONORS ═══════════════ */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-accent text-xs font-semibold uppercase tracking-widest mb-1.5">
              <Award className="w-4 h-4" />
              <span>Honors &amp; Milestones</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
              पुरस्कार आणि उपलब्धी
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-ink-muted">
            फोटो मोठा पाहण्यासाठी कार्डवरील चित्रावर क्लिक करा.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {awards.map((award, index) => (
            <article
              key={award.title}
              className="bg-paper-card border border-paper-border rounded-2xl overflow-hidden shadow-paper flex flex-col"
            >
              <button
                type="button"
                onClick={() =>
                  openLightbox(
                    awards.map((a) => ({
                      src: a.image,
                      alt: a.alt,
                      caption: a.title,
                    })),
                    index
                  )
                }
                className="group relative aspect-[4/3] w-full overflow-hidden bg-paper-warm text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={`View larger photo: ${award.title}`}
              >
                <img
                  src={award.image}
                  alt={award.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-paper/90 backdrop-blur-sm border border-paper-border text-[11px] font-semibold text-ink">
                  {award.badge}
                </span>
                <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-ink/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </button>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-serif text-lg font-bold text-ink leading-snug text-center">
                  {award.title}
                </h3>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                  {award.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ═══════════════ PRESS & MEMORIES GALLERY ═══════════════ */}
      <section>
        <div className="mb-8">
          <div className="flex items-center gap-2 text-accent text-xs font-semibold uppercase tracking-widest mb-1.5">
            <Camera className="w-4 h-4" />
            <span>Press &amp; Memories</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
            आठवणींचा खजिना
          </h2>
          <p className="text-sm text-ink-muted mt-1.5">
            माझ्या काव्यप्रवासातील काही अविस्मरणीय क्षण — वर्तमानपत्रातील बातम्या, छायाचित्रे आणि आठवणी.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryPhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() =>
                openLightbox(
                  galleryPhotos.map((p) => ({
                    src: p.src,
                    alt: p.alt,
                    caption: p.alt,
                  })),
                  index
                )
              }
              aria-label={`उघडा: ${photo.alt}`}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-paper-card border border-paper-border shadow-sm hover:border-accent/50 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors flex items-end justify-end p-2.5">
                <span className="w-8 h-8 rounded-full bg-paper-card/90 text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ═══════════════ ACCESSIBLE LIGHTBOX ═══════════════ */}
      {lightbox && activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="बंद करा (Close)"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-paper-card text-ink flex items-center justify-center hover:bg-paper-warm transition-colors shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>

          {lightbox.items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-paper-card/90 text-ink flex items-center justify-center hover:bg-paper-card transition-colors shadow-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-paper-card/90 text-ink flex items-center justify-center hover:bg-paper-card transition-colors shadow-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[80vh] w-auto max-w-full rounded-xl shadow-2xl object-contain bg-paper-card"
            />
            <div className="mt-3 flex items-center gap-3 text-sm text-paper">
              {activePhoto.caption && <span>{activePhoto.caption}</span>}
              <span className="text-xs opacity-75">
                ({lightbox.index + 1} / {lightbox.items.length})
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default About;
