'use client';

import { themeUtil } from '@/util/theme.util';
import { Sun, Moon } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

export default function ThemeSelector() {
  const [isInitDetect, setIsInitDetect] = useState(false);
  const [isLight, setIsLight] = useState(true);

  useEffect(() => {
    setIsLight(themeUtil.detectIsThemeLight());
    setIsInitDetect(true);
  }, []);

  const lightClassname = useMemo(() => {
    return isInitDetect && isLight ? 'button is-primary is-selected' : 'button';
  }, [isInitDetect, isLight]);

  const darkClassname = useMemo(() => {
    return isInitDetect && !isLight
      ? 'button is-primary is-selected'
      : 'button';
  }, [isInitDetect, isLight]);

  function selectLight() {
    setIsLight(true);
    themeUtil.saveIsThemeLight(true);
  }

  function selectDark() {
    setIsLight(false);
    themeUtil.saveIsThemeLight(false);
  }

  return (
    <div className="is-flex is-justify-content-end mt-2 mr-2">
      <div className="buttons has-addons">
        <button className={lightClassname} onClick={selectLight}>
          <Sun />
          <span className="ml-2">Light</span>
        </button>

        <button className={darkClassname} onClick={selectDark}>
          <Moon />
          <span className="ml-2">Dark</span>
        </button>
      </div>
    </div>
  );
}
