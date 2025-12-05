export type RequestSpy = {
  id: string;
  webSite: string;
  url: string;
  method: string;
  statusCode: number;
  response: string | object;
  captured: boolean;
};
