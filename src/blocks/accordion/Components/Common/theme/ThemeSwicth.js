import Default from './Default';
import ThemeFive from './ThemeFive';
import ThemeSix from './ThemeSix';

export default function ThemeSwitch({ attributes, setAttributes, id }) {

    const { theme = "default" } = attributes;

    return <ThemeChange theme={theme} {...{ attributes, setAttributes }} id={id} />
}

// Only the free themes ship in this plugin. Any other saved theme value
// (from an older version) falls back to the Default theme.
const ThemeChange = ({ theme, attributes, setAttributes, id }) => {
    switch (theme) {
        case 'themeSix':
            return <ThemeSix {...{ attributes, setAttributes }} />;
        case 'themeOne':
            return <ThemeFive {...{ attributes, setAttributes }} />;
        default:
            return <Default {...{ attributes, setAttributes }} id={id} />;
    }
}
