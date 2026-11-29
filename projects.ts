export type Project = {
  title: string;
  what: string;
  why: string;
  result: string;
  link: string | null;
  noLinkReason: string | null;
};

// YOUR TURN start projects-data
// Chapter 3.4. Move your project write-ups here from content/site.md, field by field.
export const projects: Project[] = [
  {
    title: "SaveBite",
    what: "My team of three built a Flutter app that tracks the food in your fridge, reminds you before it expires, and suggests recipes from what you already have.",
    why: "When families buy groceries in bulk and life gets busy, we forget what we already bought, and we only find it when it has already gone bad.",
    result: "A friend tried it on her own fridge, and it reminded her about food that was about to expire, so she used it first instead of throwing it away.",
    link: "https://www.figma.com/proto/E1D23xc6P5X4TbzC1G8ie2/SaveBite?node-id=0-1",
    noLinkReason: null,
  },
  {
    title: "Attendance Management System",
    what: "For my EAD semester project, I built an ASP.NET Core MVC app with SQL Server where admins set up courses and timetables, teachers mark attendance for their own classes, and students see their timetable and attendance record.",
    why: "Attendance was taken on paper, so students could not check their own record and teachers worked out percentages by hand.",
    result: "My instructor tested every feature, then removed the login and security tokens from requests in the browser's Network tab, and the app rejected each one instead of showing the page or saving the form.",
    link: "https://www.figma.com/proto/AST2XvfbbS0p2XEcEYlBL8/AMS-HIGH-FI?node-id=33-6",
    noLinkReason: null,
  },
];
// YOUR TURN end projects-data
