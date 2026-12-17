// Photos for the homepage photography tile, which shows a random one per visit.
// To add one, copy its image URL (without the query string) and details here.
// Leave out `unsplashId` for photos that aren't on Unsplash, such as client or
// event photos. They won't get the download button or the link to Unsplash.
export interface Photo {
  src: string;
  alt: string;
  title: string;
  /** Which part stays visible when the photo is cropped (CSS object-position) */
  position: string;
  unsplashId?: string;
  location?: string;
  date?: string;
  camera?: string;
}

export const photos: Photo[] = [
  {
    src: "https://images.unsplash.com/photo-1572142132586-533bb48291a6",
    alt: "Pink cherry blossoms on thin branches against a clear blue sky",
    title: "A cherry tree blooming in the spring",
    position: "75% 50%",
    unsplashId: "ylo60iOoNww",
    location: "Steilacoom, WA",
    date: "October 2019",
    camera: "Canon EOS Rebel XS",
  },
  {
    src: "https://images.unsplash.com/photo-1678221420296-78807f421c4f",
    alt: "A hand letting go of a paper airplane in front of bare trees and a deep blue sky",
    title: "A man launches a paper airplane into the air",
    position: "30% 50%",
    unsplashId: "_fyjZAAXAtE",
    location: "Leavenworth, KS",
    date: "March 2023",
    camera: "Canon EOS Rebel T2i",
  },
  {
    src: "https://images.unsplash.com/photo-1678221420120-c137c66e7501",
    alt: "A twisted, weathered tree in a dry desert landscape under a bright blue sky",
    title: "A weathered tree at Valley of Fires",
    position: "100% 50%",
    unsplashId: "Zt_1VLeBBhs",
    location: "Carrizozo, NM",
    date: "March 2023",
    camera: "iPhone XS",
  },
  {
    src: "https://images.unsplash.com/photo-1702843718267-ff2df20e6f7b",
    alt: "White, red, and blue fireworks bursting in a dark sky",
    title: "Fireworks in the night sky",
    position: "45% 40%",
    unsplashId: "_c7t7mNdXk0",
    date: "December 2023",
  },
  {
    src: "https://images.unsplash.com/photo-1645847631200-21e35ce9be61",
    alt: "The number 1 painted on the inside lane of a red running track",
    title: "Lane 1 of a running track",
    position: "25% 50%",
    unsplashId: "yWLfld6ErDY",
    date: "February 2022",
    camera: "Canon EOS Rebel T6i",
  },
];
