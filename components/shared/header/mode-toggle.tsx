'use client';

import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from 'next-themes'; //depends on: localStorage
import { MoonIcon, SunIcon, SunMoon } from 'lucide-react';
import { useEffect, useState } from 'react';


const ModeToggle = () => {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    /**
     *  Error = server vs client mismatch
        Cause = theme value differs
        Fix = wait for mount (useEffect)
        To make sure client-only data is used only after the browser loads
     */
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button
                variant="ghost"
                className="focus-visible:ring-0 focus-visible:ring-offset-0"
            >
                {theme === 'system' ? (
                    <SunMoon />
                ) : theme === 'dark' ? (
                    <MoonIcon />
                ) : (
                    <SunIcon />
                )}
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuLabel>Appearance</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
                checked={theme === 'system'}
                onClick={() => setTheme('system')}
            >
                System
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
                checked={theme === 'light'}
                onClick={() => setTheme('light')}
            >
                Light
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
                checked={theme === 'dark'}
                onClick={() => setTheme('dark')}
            >
                Dark
            </DropdownMenuCheckboxItem>
        </DropdownMenuContent>
    </DropdownMenu>;
};

export default ModeToggle;