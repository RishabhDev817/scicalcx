export interface AuthorProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  sameAs: string[];
}

export const AUTHORS: Record<string, AuthorProfile> = {
  primary: {
    id: 'primary',
    name: 'Rishabh Raj and Riya Kumari',
    role: 'Student Developers',
    bio: 'SciCalcX is built and maintained by Rishabh and Riya, two student developers. We started it to give students free, clear tools for math, statistics, unit conversion and programming practice. We write the guides, test the calculators ourselves, and fix errors when readers report them. You can reach us through the Contact page.',
    sameAs: [],
  },
};

export function resolveAuthor(authorField?: string): AuthorProfile {
  if (!authorField || authorField === 'SciCalcX') {
    return AUTHORS.primary;
  }
  if (AUTHORS[authorField]) {
    return AUTHORS[authorField];
  }
  return {
    id: authorField.toLowerCase().replace(/\s+/g, '-'),
    name: authorField,
    role: 'Contributor',
    bio: AUTHORS.primary.bio,
    sameAs: [],
  };
}
