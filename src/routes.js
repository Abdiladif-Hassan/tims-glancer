// Relsoft TiMS Glancer

/** 
  All of the routes for the TiMS GlancerReact are added here,
  You can add a new route, customize the routes and delete the routes here.

  Once you add a new route on this file it will be visible automatically on
  the Sidenav.

  For adding a new route you can follow the existing routes in the routes array.
  1. The `type` key with the `collapse` value is used for a route.
  2. The `type` key with the `title` value is used for a title inside the Sidenav. 
  3. The `type` key with the `divider` value is used for a divider between Sidenav items.
  4. The `name` key is used for the name of the route on the Sidenav.
  5. The `key` key is used for the key of the route (It will help you with the key prop inside a loop).
  6. The `icon` key is used for the icon of the route on the Sidenav, you have to add a node.
  7. The `collapse` key is used for making a collapsible item on the Sidenav that has other routes
  inside (nested routes), you need to pass the nested routes inside an array as a value for the `collapse` key.
  8. The `route` key is used to store the route location which is used for the react router.
  9. The `href` key is used to store the external links location.
  10. The `title` key is only for the item with the type of `title` and its used for the title text on the Sidenav.
  10. The `component` key is used to store the component of its route.
*/

// React layouts
import Dashboard from "layouts/dashboard";
import Tables from "layouts/tables";
import Drivers from "layouts/drivers";
import Billing from "layouts/billing";
// import RTL from "layouts/rtl";
import Notifications from "layouts/notifications";
import Profile from "layouts/profile";
import SignIn from "layouts/authentication/sign-in";
import SignUp from "layouts/authentication/sign-up";

// @mui icons
import Icon from "@mui/material/Icon";

const routes = [
  // Dashboard
  {
    type: "collapse",
    name: "Dashboard",
    key: "dashboard",
    icon: <Icon fontSize="small">dashboard</Icon>,
    route: "/dashboard",
    component: <Dashboard />,
  },
  // Loads
  {
    type: "collapse",
    name: "Loads",
    key: "loads",
    icon: <Icon fontSize="small">table_view</Icon>,
    route: "/tables",
    component: <Tables />,
  },
  // billing index 0 as submenu
  {
    type: "submenu",
    name: "Billing and Invoice",
    key: "billing",
    icon: <Icon fontSize="small">receipt_long</Icon>,
    state: false,
    index: 0,
    collapse: [
      {
        name: "Bill To Company",
        key: "billToCompany",
        icon: <Icon fontSize="small">receipt</Icon>,
        route: "/billing/billingToCompany",
        component: <Billing />,
      },
      {
        name: "OOP Invoice",
        key: "oopInvoice",
        icon: <Icon fontSize="small">receipt_long</Icon>,
        route: "/billing/OOPInvoice",
        component: <Billing />,
      },
      {
        name: "Driver Invoice",
        key: "driverInvoice",
        icon: <Icon fontSize="small">receipt_long</Icon>,
        route: "",
        component: "",
      },
      {
        name: "Dispatch Invoice",
        key: "dispatchInvoice",
        icon: <Icon fontSize="small">receipt_long</Icon>,
        route: "",
        component: "",
      },
      {
        name: "Staff Invoice",
        key: "staffIvoice",
        icon: <Icon fontSize="small">receipt_long</Icon>,
        route: "",
        component: "",
      },
    ],
  },
  // Deducts adn incomes index 1
  {
    type: "submenu",
    name: "Deducts & incomes",
    key: "deducts",
    icon: <Icon fontSize="small">attach_money</Icon>,
    state: false,
    index: 1,
    collapse: [
      {
        name: "OOP Deductions",
        key: "oopDeductions",
        icon: <Icon fontSize="small">monetization_on</Icon>,
        route: "",
        component: "",
      },
      {
        name: "Driver Deductions",
        key: "driverDeductions",
        icon: <Icon fontSize="small">monetization_on</Icon>,
        route: "/billing/OOPInvoice",
        component: <Billing />,
      },
      {
        name: "Dispatch Deductions",
        key: "dispatchDeductions",
        icon: <Icon fontSize="small">monetization_on</Icon>,
        route: "",
        component: "",
      },
      {
        name: "Staff Deductions",
        key: "staffDeductions",
        icon: <Icon fontSize="small">monetization_on</Icon>,
        route: "",
        component: "",
      },
      // Other Earning
      {
        name: "OOP Other Earning",
        key: "oopEarning",
        icon: <Icon fontSize="small">monetization_on</Icon>,
        route: "",
        component: "",
      },
      {
        name: "Driver Other Earning",
        key: "driverEarning",
        icon: <Icon fontSize="small">monetization_on</Icon>,
        route: "/billing/OOPInvoice",
        component: <Billing />,
      },
      {
        name: "Dispatch Other Earning",
        key: "dispatchEarning",
        icon: <Icon fontSize="small">monetization_on</Icon>,
        route: "",
        component: "",
      },
      {
        name: "Staff Other Earning",
        key: "staffEarning",
        icon: <Icon fontSize="small">monetization_on</Icon>,
        route: "",
        component: "",
      },
    ],
  },
  // Brocker/Factoring
  {
    type: "collapse",
    name: "Brocker/Factoring",
    key: "brocker",
    icon: <Icon fontSize="small">view_comfy</Icon>,
    route: "#",
    component: "",
  },
  // Owner Operator
  {
    type: "collapse",
    name: "Owner Operator",
    key: "oop",
    icon: <Icon fontSize="small">person</Icon>,
    route: "ownerOperator",
    component: <Drivers />,
  },
  // Driver
  {
    type: "collapse",
    name: "Drivers",
    key: "driver",
    icon: <Icon fontSize="small">people</Icon>,
    route: "drivers",
    component: <Drivers />,
  },
  // Units
  {
    type: "collapse",
    name: "Units",
    key: "units",
    icon: <Icon fontSize="small">local_shipping</Icon>,
    route: "#",
    component: "",
  },
  // Dispatcher
  {
    type: "collapse",
    name: "Dispatcher",
    key: "dispatcher",
    icon: <Icon fontSize="small">person</Icon>,
    route: "dispatcher",
    component: <Drivers />,
  },
  // Staff
  {
    type: "collapse",
    name: "Staff",
    key: "Staff",
    icon: <Icon fontSize="small">person</Icon>,
    route: "staff",
    component: <Drivers />,
  },
  // File Manager index 2 as submenu
  {
    type: "submenu",
    name: "File Manager",
    key: "fileManager",
    icon: <Icon fontSize="small">folder</Icon>,
    state: false,
    index: 2,
    collapse: [
      {
        name: "Company Files",
        key: "companyFile",
        icon: <Icon fontSize="small">source</Icon>,
        route: "",
        component: "",
      },
      {
        name: "OOP Files",
        key: "oopFiles",
        icon: <Icon fontSize="small">source</Icon>,
        route: "",
        component: "",
      },
      {
        name: "Driver Files",
        key: "driverFiles",
        icon: <Icon fontSize="small">source</Icon>,
        route: "",
        component: "",
      },
      {
        name: "Dispatch Files",
        key: "dispatchFiles",
        icon: <Icon fontSize="small">source</Icon>,
        route: "",
        component: "",
      },
      {
        name: "Staff Files",
        key: "staffFiles",
        icon: <Icon fontSize="small">source</Icon>,
        route: "",
        component: "",
      },
    ],
  },
  // Task Due and Notes
  {
    type: "collapse",
    name: "Tasks & Notes",
    key: "tasks",
    icon: <Icon fontSize="small">task</Icon>,
    route: "",
    component: "",
  },
  // Reports and Summary
  {
    type: "collapse",
    name: "Reports & Summary",
    key: "reports",
    icon: <Icon fontSize="small">summarize</Icon>,
    route: "/notifications",
    component: <Notifications />,
  },
  // Users
  {
    type: "collapse",
    name: "Users",
    key: "users",
    icon: <Icon fontSize="small">people</Icon>,
    route: "",
    component: "",
  },
  // Profile
  {
    type: "collapse",
    name: "Company Profile",
    key: "profile",
    icon: <Icon fontSize="small">person</Icon>,
    route: "/profile",
    component: <Profile />,
  },
  // sign in
  {
    type: "collapse",
    name: "Sign In",
    key: "sign-in",
    icon: <Icon fontSize="small">login</Icon>,
    route: "/authentication/sign-in",
    component: <SignIn />,
  },
  // sign up
  {
    type: "collapse",
    name: "Sign Up",
    key: "sign-up",
    icon: <Icon fontSize="small">assignment</Icon>,
    route: "/authentication/sign-up",
    component: <SignUp />,
  },
  // Louout
  {
    type: "collapse",
    name: "Logout",
    key: "logout",
    icon: <Icon fontSize="small">logout</Icon>,
    route: "#",
    component: "",
  },
];

export default routes;

// [
//   {
//     name: "pages",
//     columns: 3,
//     rowsPerColumn: 2,
//     collapse: [
//       {
//         name: "dashboards",
//         icon: <Icon>dashboard</Icon>,
//         collapse: [
//           {
//             name: "analytics",
//             route: "/dashboards/analytics",
//           },
//           {
//             name: "sales",
//             route: "/dashboards/sales",
//           },
//         ],
//       },
//       {
//         name: "users",
//         icon: <Icon>people</Icon>,
//         collapse: [
//           {
//             name: "reports",
//             route: "/pages/users/reports",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     name: "authenticaton",
//     collapse: [
//       {
//         name: "sign in",
//         dropdown: true,
//         icon: <Icon>login</Icon>,
//         collapse: [
//           {
//             name: "basic",
//             route: "/authentication/sign-in/basic",
//           },
//           {
//             name: "cover",
//             route: "/authentication/sign-in/cover",
//           },
//           {
//             name: "illustration",
//             route: "/authentication/sign-in/illustration",
//           },
//         ],
//       },
//       {
//         name: "sign up",
//         dropdown: true,
//         icon: <Icon>assignment</Icon>,
//         collapse: [
//           {
//             name: "cover",
//             route: "/authentication/sign-up/cover",
//           },
//         ],
//       },
//       {
//         name: "reset password",
//         dropdown: true,
//         icon: <Icon>restart_alt</Icon>,
//         collapse: [
//           {
//             name: "cover",
//             route: "/authentication/reset-password/cover",
//           },
//         ],
//       },
//     ],
//   },
// ]
