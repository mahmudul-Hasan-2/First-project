import './App.css'
import EidMubarak from './EidMubarak'
import Players from './Players'
import Users from './Users';

const users = [
  { id: 1, name: "John Smith", username: "john_smith", email: "john@example.com", role: "Admin", status: "Active" },
  { id: 2, name: "Emma Johnson", username: "emma_johnson", email: "emma@example.com", role: "User", status: "Inactive" },
  { id: 3, name: "Michael Brown", username: "michael_brown", email: "michael@example.com", role: "Moderator", status: "Pending" },
  { id: 4, name: "Sophia Williams", username: "sophia_williams", email: "sophia@example.com", role: "Admin", status: "Active" },
  { id: 5, name: "Daniel Jones", username: "daniel_jones", email: "daniel@example.com", role: "User", status: "Inactive" },
  { id: 6, name: "Olivia Garcia", username: "olivia_garcia", email: "olivia@example.com", role: "Moderator", status: "Pending" },
  { id: 7, name: "James Miller", username: "james_miller", email: "james@example.com", role: "Admin", status: "Active" },
  { id: 8, name: "Isabella Davis", username: "isabella_davis", email: "isabella@example.com", role: "User", status: "Inactive" },
  { id: 9, name: "William Rodriguez", username: "william_rodriguez", email: "william@example.com", role: "Moderator", status: "Pending" },
  { id: 10, name: "Mia Martinez", username: "mia_martinez", email: "mia@example.com", role: "Admin", status: "Active" },

  { id: 11, name: "Benjamin Hernandez", username: "benjamin_hernandez", email: "benjamin@example.com", role: "User", status: "Inactive" },
  { id: 12, name: "Charlotte Lopez", username: "charlotte_lopez", email: "charlotte@example.com", role: "Moderator", status: "Pending" },
  { id: 13, name: "Lucas Gonzalez", username: "lucas_gonzalez", email: "lucas@example.com", role: "Admin", status: "Active" },
  { id: 14, name: "Amelia Wilson", username: "amelia_wilson", email: "amelia@example.com", role: "User", status: "Inactive" },
  { id: 15, name: "Henry Anderson", username: "henry_anderson", email: "henry@example.com", role: "Moderator", status: "Pending" },
  { id: 16, name: "Evelyn Thomas", username: "evelyn_thomas", email: "evelyn@example.com", role: "Admin", status: "Active" },
  { id: 17, name: "Alexander Taylor", username: "alexander_taylor", email: "alex@example.com", role: "User", status: "Inactive" },
  { id: 18, name: "Harper Moore", username: "harper_moore", email: "harper@example.com", role: "Moderator", status: "Pending" },
  { id: 19, name: "Daniel Jackson", username: "daniel_jackson", email: "danielj@example.com", role: "Admin", status: "Active" },
  { id: 20, name: "Ella Martin", username: "ella_martin", email: "ella@example.com", role: "User", status: "Inactive" },

  { id: 21, name: "Matthew Lee", username: "matthew_lee", email: "matthew@example.com", role: "Moderator", status: "Pending" },
  { id: 22, name: "Avery Perez", username: "avery_perez", email: "avery@example.com", role: "Admin", status: "Active" },
  { id: 23, name: "David Thompson", username: "david_thompson", email: "david@example.com", role: "User", status: "Inactive" },
  { id: 24, name: "Sofia White", username: "sofia_white", email: "sofia@example.com", role: "Moderator", status: "Pending" },
  { id: 25, name: "Joseph Harris", username: "joseph_harris", email: "joseph@example.com", role: "Admin", status: "Active" },
  { id: 26, name: "Scarlett Sanchez", username: "scarlett_sanchez", email: "scarlett@example.com", role: "User", status: "Inactive" },
  { id: 27, name: "Samuel Clark", username: "samuel_clark", email: "samuel@example.com", role: "Moderator", status: "Pending" },
  { id: 28, name: "Victoria Ramirez", username: "victoria_ramirez", email: "victoria@example.com", role: "Admin", status: "Active" },
  { id: 29, name: "Andrew Lewis", username: "andrew_lewis", email: "andrew@example.com", role: "User", status: "Inactive" },
  { id: 30, name: "Lily Robinson", username: "lily_robinson", email: "lily@example.com", role: "Moderator", status: "Pending" },

  { id: 31, name: "Christopher Walker", username: "chris_walker", email: "chris@example.com", role: "Admin", status: "Active" },
  { id: 32, name: "Grace Young", username: "grace_young", email: "grace@example.com", role: "User", status: "Inactive" },
  { id: 33, name: "Joshua Allen", username: "joshua_allen", email: "joshua@example.com", role: "Moderator", status: "Pending" },
  { id: 34, name: "Chloe King", username: "chloe_king", email: "chloe@example.com", role: "Admin", status: "Active" },
  { id: 35, name: "Ryan Wright", username: "ryan_wright", email: "ryan@example.com", role: "User", status: "Inactive" },
  { id: 36, name: "Zoe Scott", username: "zoe_scott", email: "zoe@example.com", role: "Moderator", status: "Pending" },
  { id: 37, name: "Nathan Green", username: "nathan_green", email: "nathan@example.com", role: "Admin", status: "Active" },
  { id: 38, name: "Hannah Adams", username: "hannah_adams", email: "hannah@example.com", role: "User", status: "Inactive" },
  { id: 39, name: "Isaac Baker", username: "isaac_baker", email: "isaac@example.com", role: "Moderator", status: "Pending" },
  { id: 40, name: "Aria Nelson", username: "aria_nelson", email: "aria@example.com", role: "Admin", status: "Active" },

  // To keep it readable, pattern continues similarly up to 100
];

function App() {

  return (
    <>
      {/* <EidMubarak></EidMubarak> */}
      {/* <Players name='Mahmudul Hasan Nirab' age={29} isStudent={false}></Players> */}
      <Users users={users}></Users>
    </>
  )
}

// function EidMubarak() {

//   return (
//     <div>
//       <h2 className='btn btn-primary'>Eid Mubarak</h2>
//     </div>
//   )
// }

export default App
