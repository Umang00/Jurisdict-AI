import { LegalMemo } from './types';

export const APP_NAME = "Jurisdict";

export const SAMPLE_QUERIES = [
  "Can a landlord refuse a pet in Ontario?",
  "What is the limitation period for a debt claim?",
  "Requirements for a valid will in Ontario?"
];

// Fallback data in case API key is missing or fails
export const FALLBACK_MEMO: LegalMemo = {
  jurisdiction: "Ontario, Canada",
  summary: "Under the Residential Tenancies Act, 2006, a landlord cannot prohibit pets unless specific exceptions apply.",
  sections: [
    {
      title: "Statutory Authority",
      content: "Section 14 of the Residential Tenancies Act, 2006 (RTA) explicitly voids any provision in a tenancy agreement that prohibits the presence of animals in or about the residential complex."
    },
    {
      title: "Appellate Decisions",
      content: "No significant appellate deviation; strict interpretation of s. 14 is consistently upheld by the Divisional Court."
    },
    {
      title: "Exceptions & Nuance",
      content: "Exceptions exist under s. 76 if the animal is dangerous, causes allergic reactions to others (human rights accommodation), or substantially interferes with reasonable enjoyment."
    }
  ],
  conclusion: "A 'no pets' clause is void. However, a tenant may still face eviction if the specific pet causes damage, danger, or allergic reactions."
};
