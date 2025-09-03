import { useContext } from 'react';
import ThemeContext from './ThemeContext';
function ThemeButton (){
    const { theme, toggleTheme } =useContext(ThemeContext);
    return(<button onClick={toggleTheme}
    style={{
        backgroundColor: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#000' : '#fff',
        padding: '10px 20px',
        borderRadius: '5px',
        marginTop: '20px',
    }}>Current Theme: {theme.toUpperCase()} Click to Toggle </button>)
}

export default ThemeButton;