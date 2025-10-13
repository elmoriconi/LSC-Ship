
// whitelist of urls

const protectedRoutes = [
    "/customers",
    "/customers/new_reservations",
    "/customers/reservations/:reservationId"
]

//const matchers = protectedRoutes.map((pattern) => match(pattern))

const allowedRedirects = [
  "/",
  "login",
  "register",
  ...protectedRoutes
]

