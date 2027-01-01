export interface HttpStatusCode {
  code: number;
  name: string;
  description: string;
  type: "HTTP" | "WebDav";
}

export interface HttpStatusCodeCategory {
  category: string;
  codes: HttpStatusCode[];
}

const http = (code: number, name: string, description: string): HttpStatusCode => ({
  code,
  name,
  description,
  type: "HTTP"
});
const dav = (code: number, name: string, description: string): HttpStatusCode => ({
  code,
  name,
  description,
  type: "WebDav"
});

export const HTTP_STATUS_CATEGORIES: HttpStatusCodeCategory[] = [
  {
    category: "1xx informational response",
    codes: [
      http(100, "Continue", "Waiting for the client to send the request body."),
      http(101, "Switching Protocols", "The server has agreed to change protocol."),
      dav(102, "Processing", "The server is processing the request, but no response is available yet."),
      http(103, "Early Hints", "The server returns response headers before the final HTTP message.")
    ]
  },
  {
    category: "2xx success",
    codes: [
      http(200, "OK", "Standard response for successful HTTP requests."),
      http(201, "Created", "The request succeeded and created a new resource."),
      http(202, "Accepted", "The request was accepted for processing, but processing is not complete."),
      http(203, "Non-Authoritative Information", "The request succeeded with transformed response content."),
      http(204, "No Content", "The request succeeded and there is no response content."),
      http(205, "Reset Content", "The client should reset the document view."),
      http(206, "Partial Content", "The server is delivering part of the resource requested."),
      dav(207, "Multi-Status", "The XML response body can contain multiple response codes."),
      dav(208, "Already Reported", "Members of a DAV binding were already enumerated."),
      http(226, "IM Used", "The server fulfilled a request using a representation of the result.")
    ]
  },
  {
    category: "3xx redirection",
    codes: [
      http(300, "Multiple Choices", "Indicates multiple options for the resource."),
      http(301, "Moved Permanently", "All future requests should be directed to the given URI."),
      http(302, "Found", "Redirect to another URL."),
      http(303, "See Other", "The response can be retrieved using a GET request to another URI."),
      http(304, "Not Modified", "The resource has not been modified since the request conditions."),
      http(305, "Use Proxy", "The resource must be accessed through the specified proxy."),
      http(306, "Switch Proxy", "Reserved; no longer used."),
      http(307, "Temporary Redirect", "Repeat the request with another URI without changing its method."),
      http(308, "Permanent Redirect", "Repeat the request with another URI permanently.")
    ]
  },
  {
    category: "4xx client error",
    codes: [
      http(400, "Bad Request", "The server cannot process the request due to a client error."),
      http(401, "Unauthorized", "Authentication is required and has failed or not been provided."),
      http(402, "Payment Required", "Reserved for future payment or micropayment use."),
      http(403, "Forbidden", "The request was valid, but the server refuses action."),
      http(404, "Not Found", "The requested resource could not be found."),
      http(405, "Method Not Allowed", "The request method is not supported by this resource."),
      http(406, "Not Acceptable", "The resource cannot produce content acceptable by the request headers."),
      http(407, "Proxy Authentication Required", "The client must authenticate with the proxy first."),
      http(408, "Request Timeout", "The server timed out waiting for the request."),
      http(409, "Conflict", "The request conflicts with the current state of the resource."),
      http(410, "Gone", "The requested resource is no longer available."),
      http(411, "Length Required", "The request must specify its content length."),
      http(412, "Precondition Failed", "A request precondition was not met."),
      http(413, "Payload Too Large", "The request is larger than the server is willing to process."),
      http(414, "URI Too Long", "The URI is longer than the server can process."),
      http(415, "Unsupported Media Type", "The request media type is unsupported."),
      http(416, "Range Not Satisfiable", "The requested range cannot be supplied."),
      http(417, "Expectation Failed", "The server cannot meet an Expect header requirement."),
      http(418, "I'm a teapot", "The server refuses to brew coffee with a teapot."),
      http(421, "Misdirected Request", "The request was directed at a server unable to respond."),
      http(422, "Unprocessable Entity", "The request was well-formed but semantically invalid."),
      http(423, "Locked", "The resource being accessed is locked."),
      http(424, "Failed Dependency", "The request failed because a previous request failed."),
      http(425, "Too Early", "The server is unwilling to risk processing a replayed request."),
      http(426, "Upgrade Required", "The client should switch to a different protocol."),
      http(428, "Precondition Required", "The origin server requires the request to be conditional."),
      http(429, "Too Many Requests", "The client sent too many requests in a given time."),
      http(431, "Request Header Fields Too Large", "Request headers are too large for the server."),
      http(451, "Unavailable For Legal Reasons", "Access has been denied for legal reasons.")
    ]
  },
  {
    category: "5xx server error",
    codes: [
      http(500, "Internal Server Error", "An unexpected condition prevented the request from being fulfilled."),
      http(501, "Not Implemented", "The server does not support the requested functionality."),
      http(502, "Bad Gateway", "A gateway or proxy received an invalid upstream response."),
      http(503, "Service Unavailable", "The server is temporarily overloaded or under maintenance."),
      http(504, "Gateway Timeout", "A gateway or proxy did not receive a timely upstream response."),
      http(505, "HTTP Version Not Supported", "The server does not support the HTTP version used."),
      http(506, "Variant Also Negotiates", "Content negotiation resulted in a circular reference."),
      http(507, "Insufficient Storage", "The server cannot store the representation needed to complete the request."),
      http(508, "Loop Detected", "The server detected an infinite loop while processing the request."),
      http(510, "Not Extended", "Further extensions to the request are required."),
      http(511, "Network Authentication Required", "The client needs to authenticate to gain network access.")
    ]
  }
];

export const HTTP_STATUS_CODES = HTTP_STATUS_CATEGORIES.flatMap(({ category, codes }) =>
  codes.map((entry) => ({ ...entry, category }))
);

export function searchHttpStatusCodes(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return HTTP_STATUS_CATEGORIES;
  const matches = HTTP_STATUS_CODES.filter((entry) =>
    [String(entry.code), entry.name, entry.description, entry.category].some((value) =>
      value.toLowerCase().includes(normalized)
    )
  );
  return matches.length ? [{ category: "Search results", codes: matches }] : [];
}
