import { groq } from 'groq';

export const teamQuery = groq`*[_type == "teamMember"] | order(order asc) {
  _id,
  name,
  role,
  photo,
  linkedin,
  email
}`;

export const eventsQuery = groq`*[_type == "event"] | order(date desc) {
  _id,
  title,
  date,
  description,
  image,
  link,
  featured
}`;

export const socialLinksQuery = groq`*[_type == "socialLink" && isFooter == true] {
  _id,
  platform,
  url
}`;