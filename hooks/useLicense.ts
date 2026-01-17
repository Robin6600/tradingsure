
import { useState, useEffect, useCallback } from 'react';

const LICENSE_KEYS = [
    'SNIPER-PRO-72A1', 'SNIPER-PRO-B942', 'SNIPER-PRO-C538',
    'SNIPER-PRO-DF12', 'SNIPER-PRO-E890', 'SNIPER-PRO-F271',
    'SNIPER-PRO-314B', 'SNIPER-PRO-99E7', 'SNIPER-PRO-A01D',
    'SNIPER-PRO-66C5'
];
const TRIAL_COUNT_KEY = 'sniperPro_trialsLeft';
const LICENSE_STATUS_KEY = 'sniperPro_isLicensed';
const TOTAL_TRIALS = 3;

export const useLicense = () => {
    const [trialsLeft, setTrialsLeft] = useState<number>(() => {
        const storedTrials = localStorage.getItem(TRIAL_COUNT_KEY);
        if (storedTrials === null) {
            return TOTAL_TRIALS;
        }
        return parseInt(storedTrials, 10);
    });

    const [isLicensed, setIsLicensed] = useState<boolean>(() => {
        const storedLicense = localStorage.getItem(LICENSE_STATUS_KEY);
        return storedLicense === 'true';
    });

    useEffect(() => {
        localStorage.setItem(TRIAL_COUNT_KEY, trialsLeft.toString());
    }, [trialsLeft]);

    useEffect(() => {
        localStorage.setItem(LICENSE_STATUS_KEY, isLicensed.toString());
    }, [isLicensed]);

    const useTrial = useCallback(() => {
        if (!isLicensed) {
            setTrialsLeft(prev => Math.max(0, prev - 1));
        }
    }, [isLicensed]);

    const checkLicense = useCallback((key: string): boolean => {
        if (LICENSE_KEYS.includes(key.trim().toUpperCase())) {
            setIsLicensed(true);
            return true;
        }
        return false;
    }, []);

    const isBlocked = !isLicensed && trialsLeft <= 0;

    return { trialsLeft, isLicensed, useTrial, checkLicense, isBlocked };
};
