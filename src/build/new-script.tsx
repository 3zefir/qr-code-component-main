import Box from '@mui/material/Box';
import imageQr from '../assets/images/image-qr-code.png';
import './new-style.css';
import {uiComponents} from "../assets/data/uiComponents/uiComp.ts";

const {Title, Paragraph} = uiComponents

function App() {


  return (
    <Box className='qr'>

      <Box className="qr__header">

        <img src={imageQr} alt="" className="header__image"/>

      </Box>

      <Box className="qr__content">

        <Title className="content__title">Improve your front-end skills by building projects</Title>

      </Box>

      <Box className="qr__footer">

        <Paragraph className="footer__info">Scan the QR code to visit Frontend Mentor and take your coding skills to the next level</Paragraph>

      </Box>

    </Box>
  )
}

export default App