import './App.css'
import {BrowserRouter} from "react-router";
import {Menu} from "./components/Menu.tsx";
import {MenuItem} from "./components/MenuItem.tsx";

function App() {

  return (
    <BrowserRouter>
      <Menu>
        <MenuItem to="/deployments" name="Deployments"/>
        <MenuItem to="/containers" name="Containers"/>
        <MenuItem name="Configuration">
          <MenuItem to="/test" name="Test"/>
          <MenuItem to="/test" name="Test"/>
          <MenuItem to="/test" name="Test"/>
        </MenuItem>
      </Menu>
    </BrowserRouter>
  )
}

export default App
