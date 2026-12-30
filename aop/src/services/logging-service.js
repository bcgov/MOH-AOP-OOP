import axios from "axios";
import { format as formatDateFns } from "date-fns";

const getBCTimestamp = () => {
  return formatDateFns(new Date(), "yyyy-MM-dd HH:mm:ss zzz");
};

export const log = (logItem, uuid, refNumber) => {
  const baseUrl = "/aop/api/logging";

  const headers = {
    "Content-Type": "application/json",
    logsource: window.location.hostname,
    timestamp: getBCTimestamp(),
    program: "aop",
    severity: refNumber ? "info" : "error",
    referenceNumber: refNumber,
    applicationId: uuid,
  };

  const options = { headers: headers, responseType: "text" };

  const body = {
    body: logItem,
  };

  axios
    .post(baseUrl, body, options)
    // Use below then for troubleshooting if needed
    .then(() => {})
    .catch((err) => {
      console.log("Logging error:", err);
    });
};
