export const nameRegex = /^[a-zA-Z\s'-]+$/;

export const postalRules = {
  NG: {
    regex: /^\d{6}$/,
    example: "100001 (6 digits)",
  },

  GH: {
    regex: /^[A-Z]{2}-\d{3}-\d{4}$/i,
    example: "GA-183-8164",
  },

  SA: {
    regex: /^\d{4}$/,
    example: "2000 (4 digits)",
  },

  US: {
    regex: /^\d{5}(-\d{4})?$/,
    example: "12345 or 12345-6789",
  },

  GB: {
    regex: /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i,
    example: "SW1A 1AA",
  },

  CH: {
    regex: /^\d{6}$/,
    example: "100000 (6 digits)",
  },

  DE: {
    regex: /^\d{5}$/,
    example: "10115 (5 digits)",
  },
};

export const digitsCheck = /[^\d\s()-]/;




