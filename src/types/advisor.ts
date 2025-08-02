export interface Advisor {
  name: string;
  email: string;
  semblance: string;
  avatar: string;
  socialMedia?: [
    {
      name: string;
      url: string;
    },
  ];
}
