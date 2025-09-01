import {styled} from "@mui/material";
import Typography from "@mui/material/Typography";

export const uiComponents = {
    Title: styled(Typography)({
        fontWeight: '600',
        fontSize: '1.35rem',
        textAlign: 'center',
        width: '13em',
        fontFamily: 'Outfit',
        letterSpacing: '.4px',
        lineHeight: '26px',
        color: 'hsl(218, 44%, 22%)'
    }),
    Paragraph: styled(Typography)({
        fontWeight: '500',
        fontSize: '.8rem',
        textAlign: 'center',
        width: '19.8em',
        fontFamily: 'Outfit',
        letterSpacing: '1.2px',
        lineHeight: '21px',
        color: 'hsl(216, 15%, 48%)',
    })
}