import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Blocks from "../../../../bpl-tools/Admin/Blocks";
import Demos from "../../../../bpl-tools/Admin/Demos";
import Pricing from "../../../../bpl-tools/Admin/Pricing";
import FeatureCompare from "../../../../bpl-tools/Admin/FeatureCompare";
import OurPlugins from "../../../../bpl-tools/Admin/OurPlugins";
import Welcome from "../../../../bpl-tools/Admin/Welcome";
import Settings from "../../../../bpl-tools/Admin/Settings";

import Layout from "./Layout";
import GoogleFontsSetting from "./GoogleFontsSetting";
import { demoInfo, pricingInfo, settingsInfo, welcomeInfo } from '../utilsData/data';
import blocks from "../utilsData/blocks";

// Only this plugin's own block is listed. Pricing and Feature Comparison describe Pro.
const freeBlocks = blocks;
import useBlocksSettings from "../utilsData/useBlocksSettings";

const App = (props) => {
  const { adminUrl, action, nonce } = props;

  const { data, internalStatus, saveToBackend } = useBlocksSettings(action, nonce);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout {...props} />}>
          <Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

          <Route path="welcome" element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

          <Route
            path="blocks"
            element={
              <Blocks
                disabledBlocks={data}
                onChange={saveToBackend}
                allBlocks={freeBlocks}
                status={internalStatus}
              />
            }
          />

          <Route
            path="demos"
            element={<Demos {...props} demoInfo={demoInfo} />}
          />

          <Route
            path="pricing"
            element={
              <Pricing pricingInfo={pricingInfo} options={{}} {...props} />
            }
          />

          <Route
            path="feature-comparison"
            element={<FeatureCompare plans={["free", "pro"]} {...props} />}
          />

          <Route path="our-plugins" element={<OurPlugins {...props} />} />

          <Route
            path="settings"
            element={
              <Settings {...props} {...settingsInfo}>
                <GoogleFontsSetting {...props} />
              </Settings>
            }
          />

          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};
export default App;