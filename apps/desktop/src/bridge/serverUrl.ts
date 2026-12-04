/** The server the app talks to, for components far from App (pictures served by the server). */
let current = "";
export const setServerUrl = (url: string) => {
  current = url.replace(/\/$/, "");
};
export const serverUrlNow = () => current;
