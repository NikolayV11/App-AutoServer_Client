enum StatusLoading {
  LOADING = "loading",
  SUCCESS = "success",
  ERROR = "error",
}

interface StatusCode{
  status : number;
  message : string;
}
export {StatusLoading, type StatusCode}