import React from 'react';
import { useSettings } from '../../shared/contexts/SettingsContext';
import './Settings.scss';

function Settings() {
    const { settings, toggleOpenLinksInNewTab, setTheme, setFont, setSpacing } = useSettings();

    const handleThemeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setTheme(event.target.value);
    };

    const handleFontSizeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setFont(event.target.value);
    };

    const handleSpacingChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSpacing(event.target.value);
    };

    return (
        <div className="settings-panel">
            <div className="setting-item">
                <label>
                    <input
                        type="checkbox"
                        checked={settings.openLinkInNewTab}
                        onChange={toggleOpenLinksInNewTab}
                    />
                    Open links in new tab
                </label>
            </div>
            <div className="setting-item">
                <label>
                    Theme:
                    <select value={settings.theme} onChange={handleThemeChange}>
                        <option value="default">Default</option>
                        <option value="night">Night</option>
                        <option value="black">Black</option>
                    </select>
                </label>
            </div>
            <div className="setting-item">
                <label>
                    Font Size:
                    <select value={settings.titleFontSize} onChange={handleFontSizeChange}>
                        <option value="14">14px</option>
                        <option value="16">16px</option>
                        <option value="18">18px</option>
                        <option value="20">20px</option>
                    </select>
                </label>
            </div>
            <div className="setting-item">
                <label>
                    List Spacing:
                    <select value={settings.listSpacing} onChange={handleSpacingChange}>
                        <option value="0">Compact</option>
                        <option value="5">Normal</option>
                        <option value="10">Spacious</option>
                    </select>
                </label>
            </div>
        </div>
    );
}

export default Settings;
