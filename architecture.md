# Campus Events diagrams

This document describes the current implemented system. `Student / Visitor`
is a non-admin user role: visitors can browse events, while registration,
My Registrations, and logout require authentication.

## Use-Case Diagram

Mermaid has no dedicated UML use-case shape, so this view uses actors and
elliptical nodes inside a system boundary.

```mermaid
flowchart LR
  visitor["Visitor"]
  student["Student"]
  admin["Administrator"]

  subgraph system["Campus Events System"]
    direction TB
    browse([Browse events])
    search([Search and filter events])
    details([View event details])
    signup([Sign up])
    login([Log in / log out])
    register([Register for an event])
    cancel([Cancel registration])
    myRegs([View my registrations])
    manage([Manage events])
    create([Create event])
    edit([Edit event])
    delete([Delete event])
  end

  visitor --- browse
  visitor --- search
  visitor --- details
  visitor --- signup
  visitor --- login

  student --- browse
  student --- search
  student --- details
  student --- login
  student --- register
  student --- cancel
  student --- myRegs

  admin --- login
  admin --- browse
  admin --- manage
  manage -.-> create
  manage -.-> edit
  manage -.-> delete
```

## Activity Diagram (Swimlane)

The lanes represent the user, the React application, and Firebase services.

```mermaid
flowchart LR
  subgraph user["Student / Visitor / Administrator"]
    direction TB
    start([Open app])
    choose{"Choose an activity"}
    browseAction["Browse or search events"]
    selectAction["Select an event"]
    authAction["Enter login or sign-up details"]
    registrationAction{"Register or cancel?"}
    adminAction["Enter event data or select an event"]
    finish([Finish])
  end

  subgraph app["Campus Events app"]
    direction TB
    initialize["Initialize routes and auth context"]
    routeCheck{"Route protected?"}
    authCheck{"User authenticated?"}
    roleCheck{"Admin role?"}
    showEvents["Display event list and filters"]
    showDetails["Display event details"]
    showAuth["Validate login or sign-up form"]
    registeredCheck{"Already registered?"}
    pastCheck{"Event has passed?"}
    regClosed["Show registration closed"]
    registrationResult["Create or delete registration"]
    showRegistrations["Display My Registrations"]
    showAdmin["Display admin event form and event table"]
    saveEvent{"Create, edit, or delete?"}
    showStatus["Display success or error status"]
  end

  subgraph firebase["Firebase services"]
    direction TB
    authState["Firebase Authentication"]
    eventData[("Events collection")]
    registrationData[("Registrations collection")]
    roleData[("Users collection")]
  end

  start --> initialize --> authState --> choose

  choose -->|Browse| browseAction --> showEvents
  showEvents --> eventData
  eventData --> showEvents
  showEvents -->|Select event| selectAction --> showDetails
  showDetails --> eventData
  eventData --> showDetails

  choose -->|Register| routeCheck
  routeCheck -->|Protected| authCheck
  authCheck -->|No| authAction --> showAuth
  showAuth --> authState
  authState -->|Session created| authCheck
  authCheck -->|Yes| registeredCheck

  registeredCheck -->|Already registered| registrationAction
  registeredCheck -->|Not registered| pastCheck
  pastCheck -->|Yes| regClosed --> finish
  pastCheck -->|No| registrationAction
  registrationAction -->|Register| registrationResult
  registrationAction -->|Cancel| registrationResult
  registrationResult --> registrationData
  registrationData --> showRegistrations
  showRegistrations --> finish

  choose -->|View registrations| routeCheck
  routeCheck -->|Protected| authCheck
  authCheck -->|Yes| showRegistrations
  showRegistrations --> registrationData
  registrationData --> showRegistrations

  choose -->|Admin| routeCheck
  routeCheck -->|Admin page| authCheck
  authCheck -->|Yes| roleCheck
  roleCheck -->|No| finish
  roleCheck -->|Yes| roleData
  roleData -->|Authorized| showAdmin
  showAdmin --> adminAction
  adminAction --> saveEvent
  saveEvent -->|Create, edit, or delete| eventData
  eventData --> showStatus --> finish
```

## DFD Level 0

The context diagram treats the Campus Events application as one process.

```mermaid
flowchart LR
  student["Student / Visitor"]
  admin["Administrator"]
  system(("0: Campus Events System"))
  firebaseAuth["Firebase Authentication"]
  firestore["Cloud Firestore"]

  student -->|"Browse/filter queries, credentials, registration actions"| system
  system -->|"Event information, auth feedback, registration status and list"| student

  admin -->|"Credentials and event management actions"| system
  system -->|"Event information and management results"| admin

  system -->|"Sign-in, sign-up, and sign-out requests"| firebaseAuth
  firebaseAuth -->|"Identity and authentication result"| system

  system -->|"Event, user-role, and registration data requests"| firestore
  firestore -->|"Event, role, and registration records"| system
```

## DFD Level 1

```mermaid
flowchart LR
  student["Student / Visitor"]
  admin["Administrator"]
  firebaseAuth["Firebase Authentication"]

  auth(("1.0 Authenticate user"))
  browse(("2.0 Browse and filter events"))
  registrations(("3.0 Manage registrations"))
  adminEvents(("4.0 Manage events"))

  users[("D1: Users and roles")]
  events[("D2: Events")]
  regs[("D3: Registrations")]

  student -->|"Credentials and auth actions"| auth
  auth -->|"Sign-in/sign-up requests"| firebaseAuth
  firebaseAuth -->|"Identity and auth result"| auth
  auth -->|"Create/read user profile and role"| users
  users -->|"User role"| auth
  auth -->|"Session and auth result"| student

  student -->|"Browse, search, and category filter"| browse
  browse -->|"Read event records"| events
  events -->|"Events and categories"| browse
  browse -->|"Event list and details"| student

  student -->|"Register, cancel, or view registrations"| registrations
  registrations -->|"Read event details"| events
  events -->|"Event title and date"| registrations
  registrations -->|"Create, read, or delete registration"| regs
  regs -->|"Registration records"| registrations
  registrations -->|"Registration status and list"| student

  admin -->|"Event create, update, and delete actions"| adminEvents
  adminEvents -->|"Verify admin role"| users
  users -->|"Role record"| adminEvents
  adminEvents -->|"Create, read, update, or delete event"| events
  events -->|"Event records and operation result"| adminEvents
  adminEvents -->|"Event list and operation status"| admin
```
