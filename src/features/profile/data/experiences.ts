import type { Experience } from "../types/experiences";

export const EXPERIENCES: Experience[] = [
  {
    id: "ascezen",
    companyName: "Ascezen Consulting Private Limited",
    companyLogo: "",
    positions: [
      {
        id: "ascezen-intern",
        title: "AI Engineer Intern",
        employmentPeriod: {
          start: "2024",
        },
        employmentType: "Internship",
        employmentLocation: "India",
        icon: "code",
        description: `Currently working as an AI Engineer Intern, exploring **Machine Learning** and **Deep Learning** applications.`,
        skills: [
          "Artificial Intelligence",
          "Machine Learning",
          "Deep Learning",
          "Python",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
];
