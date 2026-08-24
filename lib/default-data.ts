import type { SiteData } from "./types";

export const defaultData: SiteData = {
  writer: {
    name: "Yousuf Ahmed Bukhari",
    title: "Poet · Novelist · Lyricist",
    bio: {
      urdu: "یوسف احمد بخاری اردو ادب کے ایک نابغہ مصنف ہیں۔ ان کی شاعری، نثر اور گیتوں میں جذبات، فلسفہ اور انسانی تجربے کی گہرائی نمایاں ہے۔ WARQ ان کے ادبی سفر کا ڈیجیٹل گلدستہ ہے۔",
      roman: "Yousuf Ahmed Bukhari Urdu adab ke ek nabegha musannif hain. Un ki shairi, nasr aur geeton mein jazbaat, falsafa aur insani tajurbe ki gehraai numayan hai. WARQ un ke adabi safar ka digital guldasta hai.",
      english:
        "Yousuf Ahmed Bukhari is a distinguished writer of Urdu literature. His poetry, prose, and lyrics reflect depth of emotion, philosophy, and human experience. WARQ is the digital anthology of his literary journey.",
    },
    tagline: {
      urdu: "الفاظ میں روشنی، الفاظ میں جادو",
      roman: "Alfaaz mein roshni, alfaaz mein jaadu",
      english: "Light in words, magic in verse",
    },
  },
  poetries: [
    {
      id: "poem-1",
      title: {
        urdu: "خاموشی کا راز",
        roman: "Khamoshi ka Raaz",
        english: "The Secret of Silence",
      },
      content: {
        urdu: "خاموشی میں بھی ایک بات ہوتی ہے،\nجو الفاظ کہ نہیں پاتے۔\nدل کی گہرائیوں سے اٹھتی ہے،\nایک نرم سی آواز، ایک خاموش سی رات۔",
        roman: "Khamoshi mein bhi ek baat hoti hai,\nJo alfaaz keh nahi paate.\nDil ki gehraaiyon se uthti hai,\nEk narm si aawaaz, ek khamosh si raat.",
        english:
          "Even silence holds a meaning,\nThat words fail to convey.\nIt rises from the depths of the heart,\nA gentle voice, a quiet night.",
      },
      createdAt: "2026-01-15T10:00:00.000Z",
      updatedAt: "2026-01-15T10:00:00.000Z",
    },
    {
      id: "poem-2",
      title: {
        urdu: "چاندنی رات",
        roman: "Chaandni Raat",
        english: "Moonlit Night",
      },
      content: {
        urdu: "چاندنی رات میں ستارے بولتے ہیں،\nہر ایک اپنی کہانی سناتا ہے۔\nہم بھی کبھی ان میں شامل تھے،\nاب صرف سننے والے رہ گئے ہیں۔",
        roman: "Chaandni raat mein sitaare bolte hain,\nHar ek apni kahaani sunaata hai.\nHum bhi kabhi un mein shaamil the,\nAb sirf sunne waale reh gaye hain.",
        english:
          "On moonlit nights the stars speak,\nEach one telling its own tale.\nWe too were once among them,\nNow only listeners remain.",
      },
      createdAt: "2026-01-20T10:00:00.000Z",
      updatedAt: "2026-01-20T10:00:00.000Z",
    },
  ],
  novels: [
    {
      id: "novel-1",
      title: {
        urdu: "سایہ و روشنی",
        roman: "Saaya o Roshni",
        english: "Shadow and Light",
      },
      description: {
        urdu: "ایک نوجوان کے سفر کی کہانی جو اپنے اندر اور باہر دونوں دنیاوں کو تلاش کرتا ہے۔",
        roman: "Ek naujawan ke safar ki kahaani jo apne andar aur baahar dono duniyaon ko talaash karta hai.",
        english:
          "The story of a young man's journey searching both the worlds within and without.",
      },
      chapters: [
        {
          id: "ch-1",
          title: {
            urdu: "پہلا باب: آغاز",
            roman: "Pehla Baab: Aaghaz",
            english: "Chapter One: The Beginning",
          },
          content: {
            urdu: "صبح کی پہلی کرن جب کھڑکی سے داخل ہوئی، تو احساس نے آنکھیں کھول دیں۔ آج ایک نیا دن تھا، اور شاید ایک نئی کہانی بھی۔",
            roman: "Subah ki pehli kiran jab khidki se daakhil hui, to ehsaas ne aankhein khol deen. Aaj ek naya din tha, aur shayad ek nayi kahaani bhi.",
            english:
              "When the first ray of morning entered through the window, feeling opened the eyes. Today was a new day, and perhaps a new story as well.",
          },
        },
        {
          id: "ch-2",
          title: {
            urdu: "دوسرا باب: راستہ",
            roman: "Doosra Baab: Raasta",
            english: "Chapter Two: The Path",
          },
          content: {
            urdu: "راستے لمبے تھے اور منزل دور، مگر قدم رکے نہیں۔ ہر موڑ پر ایک سبق تھا، ہر رکاوٹ میں ایک درس۔",
            roman: "Raaste lambe the aur manzil door, magar qadam ruke nahi. Har mor par ek sabaq tha, har rukaawat mein ek darss.",
            english:
              "The paths were long and the destination far, yet the steps did not halt. At every turn there was a lesson, in every obstacle a teaching.",
          },
        },
      ],
      createdAt: "2026-01-10T10:00:00.000Z",
      updatedAt: "2026-01-10T10:00:00.000Z",
    },
  ],
  songs: [
    {
      id: "song-1",
      title: {
        urdu: "دل کی بات",
        roman: "Dil ki Baat",
        english: "Words of the Heart",
      },
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description: {
        urdu: "دل کی گہرائیوں سے اٹھتی ایک دھن",
        roman: "Dil ki gehraaiyon se uthti ek dhun",
        english: "A melody rising from the depths of the heart",
      },
      createdAt: "2026-01-05T10:00:00.000Z",
      updatedAt: "2026-01-05T10:00:00.000Z",
    },
    {
      id: "song-2",
      title: {
        urdu: "رات کا سفر",
        roman: "Raat ka Safar",
        english: "Journey of the Night",
      },
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description: {
        urdu: "رات کی خاموشی میں گونجتی آواز",
        roman: "Raat ki khamoshi mein goonjti aawaaz",
        english: "A voice echoing in the silence of night",
      },
      createdAt: "2026-01-08T10:00:00.000Z",
      updatedAt: "2026-01-08T10:00:00.000Z",
    },
  ],
};
