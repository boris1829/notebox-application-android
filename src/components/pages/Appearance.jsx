import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Appearance = () => {

    const navigate = useNavigate();

    const [textSize, setTextSize] = useState(
        localStorage.getItem('notebox-text-size') || 'none'
    );

    const [font, setFont] = useState(
        localStorage.getItem('notebox-font') || 'none'
    );

    const [fontStyle, setFontStyle] = useState(
        localStorage.getItem('notebox-font-style') || 'none'
    );

    const [uiStyle, setUiStyle] = useState(
        localStorage.getItem('notebox-ui-style') || 'none'
    );

    useEffect(() => {

        localStorage.setItem('notebox-text-size', textSize);
        localStorage.setItem('notebox-font', font);
        localStorage.setItem('notebox-font-style', fontStyle);
        localStorage.setItem('notebox-ui-style', uiStyle);

        const root = document.documentElement;
        const body = document.body;

        // FONT SIZE

        if (textSize === 'none') {
            root.style.removeProperty('font-size');
        } else {
            root.style.fontSize = textSize;
        }

        // FONT FAMILY

        body.style.fontFamily = font === 'none' ? '' : font;

        // FONT STYLE

        body.style.fontWeight = fontStyle === 'bold' ? 'bold' : '';
        body.style.fontStyle = fontStyle === 'italic' ? 'italic' : '';
        body.style.textDecoration = fontStyle === 'underline' ? 'underline' : '';

        // UI STYLE

        const radius = {
            round: '24px',
            crisp: '4px',
            soft: '12px'
        };

        if (uiStyle === 'none') {
            root.style.removeProperty('--notebox-ui-radius');
        } else {
            root.style.setProperty(
                '--notebox-ui-radius',
                radius[uiStyle]
            );
        }

    }, [textSize, font, fontStyle, uiStyle]);

    return (
        <div className="appearance-container">

            {/* HEADER */}

            <div className="appearance-header">

                <button
                    type="button"
                    className="page-back-button"
                    onClick={() => navigate('/settings')}
                    aria-label="Go Back"
                >
                    <i className="bi bi-arrow-left"></i>
                </button>

                <div>
                    <h4 className="appearance-title">
                        Appearance
                    </h4>

                    <small className="appearance-subtitle">
                        Customize your reading experience
                    </small>
                </div>

            </div>

            {/* TEXT STYLE */}

            <div className="appearance-section">

                <div className="appearance-section-heading">

                    <i className="bi bi-type"></i>

                    <h6>Text Style</h6>

                </div>

                <div className="appearance-card">

                    {/* TEXT SIZE */}

                    <div className="appearance-form-group">

                        <label
                            htmlFor="appearance-text-size"
                            className="appearance-label"
                        >
                            Text Size
                        </label>

                        <select
                            id="appearance-text-size"
                            className="appearance-select"
                            value={textSize}
                            onChange={(e) => setTextSize(e.target.value)}
                        >
                            <option value="none">Default</option>
                            <option value="12px">Smaller</option>
                            <option value="14px">Small</option>
                            <option value="16px">Normal</option>
                            <option value="20px">Big</option>
                            <option value="24px">Bigger</option>
                        </select>

                    </div>

                    {/* FONT FAMILY */}

                    <div className="appearance-form-group">

                        <label
                            htmlFor="appearance-font"
                            className="appearance-label"
                        >
                            Font Family
                        </label>

                        <select
                            id="appearance-font"
                            className="appearance-select"
                            value={font}
                            onChange={(e) => setFont(e.target.value)}
                        >
                            <option value="none">Default</option>
                            <option value="Arial">Arial</option>
                            <option value="Verdana">Verdana</option>
                            <option value="Tahoma">Tahoma</option>
                            <option value="Trebuchet MS">Trebuchet MS</option>
                            <option value="Georgia">Georgia</option>
                            <option value="Times New Roman">Times New Roman</option>
                            <option value="Garamond">Garamond</option>
                            <option value="Courier New">Courier New</option>
                            <option value="Comic Sans MS">Comic Sans MS</option>
                            <option value="Lucida Console">Lucida Console</option>
                        </select>

                    </div>

                    {/* FONT STYLE */}

                    <div className="appearance-form-group">

                        <label
                            htmlFor="appearance-font-style"
                            className="appearance-label"
                        >
                            Font Style
                        </label>

                        <select
                            id="appearance-font-style"
                            className="appearance-select"
                            value={fontStyle}
                            onChange={(e) => setFontStyle(e.target.value)}
                        >
                            <option value="none">Default</option>
                            <option value="normal">Normal</option>
                            <option value="bold">Bold</option>
                            <option value="italic">Italic</option>
                            <option value="underline">Underline</option>
                        </select>

                    </div>

                </div>

            </div>

            {/* UI STYLE */}

            <div className="appearance-section">

                <div className="appearance-section-heading">

                    <i className="bi bi-grid"></i>

                    <h6>UI Style</h6>

                </div>

                <div className="appearance-card">

                    <div className="appearance-form-group">

                        <label
                            htmlFor="appearance-ui-style"
                            className="appearance-label"
                        >
                            Corner Style
                        </label>

                        <select
                            id="appearance-ui-style"
                            className="appearance-select"
                            value={uiStyle}
                            onChange={(e) => setUiStyle(e.target.value)}
                        >
                            <option value="none">Default</option>
                            <option value="round">Round</option>
                            <option value="crisp">Crisp</option>
                            <option value="soft">Soft</option>
                        </select>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Appearance;