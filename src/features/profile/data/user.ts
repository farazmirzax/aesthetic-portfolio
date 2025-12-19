import type { User } from "@/features/profile/types/user";

export const USER: User = {
  firstName: "Enaba",
  lastName: "Salman",
  displayName: "Enaba Salman",
  username: "enabasal",
  gender: "female",
  pronouns: "she/her",
  bio: "AI Engineer aspirant passionate about ML and DL",
  flipSentences: ["AI Enthusiast", "ML Explorer", "Tech Learner"],
  address: "Lucknow, India",
  phoneNumber: "KzkxKSA5MjE5NDc2MDA4", // E.164 format, base64 encoded (https://t.io.vn/base64-string-converter)
  email: "ZW5hYmE1ODRAZ21haWwuY29t", // base64 encoded
  website: "https://github.com/enabasal",
  jobTitle: "AI Engineer Intern",
  jobs: [
    {
      title: "AI Engineer Intern",
      company: "Ascezen Consulting Private Limited",
      website: "https://www.ascezen.com",
    },
  ],
  about: `
Hi, I'm **Enaba Salman**, an aspiring AI Engineer with a strong interest in **Machine Learning** and **Deep Learning**. I enjoy exploring how data-driven models can solve real-world problems and am actively building my foundation in AI through hands-on learning and projects.

Curious, driven, and growth-oriented, I'm constantly expanding my skill set to stay aligned with the rapidly evolving AI landscape. I believe in the power of technology to transform ideas into impactful solutions.
  `,
  avatar: "./profile_pic.jpg",
  // ogImage:
  //   "https://assets.chanhdai.com/images/screenshot-og-image-light.png?t=1759581475",
  ogImage: "",
  namePronunciationUrl: "",
  keywords: [
    "enaba",
    "enabasalman",
    "enaba salman",
    "enabasal",
    "ai engineer",
    "machine learning",
    "deep learning",
  ],
  dateCreated: "2023-10-20", // YYYY-MM-DD
};
