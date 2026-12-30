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

        // Remove old color settings
        root.style.removeProperty('--notebox-text-color');
        root.style.removeProperty('--notebox-background');
        root.style.removeProperty('--bs-body-color');
        root.style.removeProperty('--bs-heading-color');
        root.style.removeProperty('--bs-secondary-color');
        root.style.removeProperty('--bs-body-bg');
        root.style.removeProperty('--bs-secondary-bg');
        root.style.removeProperty('--bs-tertiary-bg');
        body.style.removeProperty('background');

        // Font Size
        if (textSize === 'none') {
            root.style.removeProperty('font-size');
        } else {
            root.style.fontSize = textSize;
        }

        // Font Family
        body.style.fontFamily = font === 'none' ? '' : font;

        // Font Style
        body.style.fontWeight =
            fontStyle === 'bold' ? 'bold' : '';

        body.style.fontStyle =
            fontStyle === 'italic' ? 'italic' : '';

        body.style.textDecoration =
            fontStyle === 'underline' ? 'underline' : '';

        // UI Style
        if (uiStyle === 'none') {
            root.style.removeProperty('--notebox-border-radius');
        } else {
            const radius =
                uiStyle === 'round' ? '20px' :
                uiStyle === 'crisp' ? '0px' : '10px';

            root.style.setProperty('--notebox-border-radius', radius);
        }

    }, [textSize, font, fontStyle, uiStyle]);

    return (
        <div className="container py-4">

            <div className="d-flex align-items-center mb-4">

                <button
                    className="btn btn-outline-primary me-3"
                    onClick={() => navigate('/settings')}
                >
                    <i className="bi bi-arrow-left"></i>
                </button>

                <h2 className="fw-bold text-body mb-0">
                    Appearance
                </h2>

            </div>

            <h5 className="fw-bold text-primary mb-3">
                Text Style
            </h5>

            <div className="mb-3">
                <label className="form-label fw-bold">Size</label>

                <select
                    className="form-select"
                    value={textSize}
                    onChange={(e) => setTextSize(e.target.value)}
                >
                    <option value="none">None</option>
                    <option value="12px">Smaller</option>
                    <option value="14px">Small</option>
                    <option value="16px">Normal</option>
                    <option value="20px">Big</option>
                    <option value="24px">Bigger</option>
                </select>
            </div>

            <div className="mb-3">
                <label className="form-label fw-bold">Font</label>

                <select
                    className="form-select"
                    value={font}
                    onChange={(e) => setFont(e.target.value)}
                >
                    <option value="none">None</option>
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

            <div className="mb-4">
                <label className="form-label fw-bold">Font Style</label>

                <select
                    className="form-select"
                    value={fontStyle}
                    onChange={(e) => setFontStyle(e.target.value)}
                >
                    <option value="none">None</option>
                    <option value="normal">Normal</option>
                    <option value="bold">Bold</option>
                    <option value="italic">Italic</option>
                    <option value="underline">Underline</option>
                </select>
            </div>

            <hr />

            <h5 className="fw-bold text-primary mb-3">
                UI Style
            </h5>

            <div className="mb-3">
                <label className="form-label fw-bold">UI Style</label>

                <select
                    className="form-select"
                    value={uiStyle}
                    onChange={(e) => setUiStyle(e.target.value)}
                >
                    <option value="none">None</option>
                    <option value="round">Round</option>
                    <option value="crisp">Crisp</option>
                    <option value="soft">Soft</option>
                </select>
            </div>

        </div>
    );
};

export default Appearance;