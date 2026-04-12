import Link from 'next/link';
import { auth } from '@/auth';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { signOutUser } from '@/lib/actions/user.actions';

const UserButton = async () => {
    const session = await auth();
    if (!session)
        return (
            <Button asChild>
                <Link href='/sign-in'>
                    Sign In
                </Link>
            </Button>
            //Button = style + behavior wrapper, asChild = “give that style to my child instead”
            //It makes Link act like a button (visually & style-wise)
        );

    const firstInitial = session.user?.name?.charAt(0).toUpperCase() ?? '';

    return (
        <div className='flex gap-2 items-center'>
            <DropdownMenu>
                {/* The Button provides the UI, and DropdownMenuTrigger adds dropdown behavior. With asChild, the Button becomes the actual trigger element. */}
                <DropdownMenuTrigger asChild>
                    <Button
                        variant='ghost'
                        className='relative w-8 h-8 rounded-full ml-2 flex items-center justify-center bg-gray-300'
                    >
                        {firstInitial}
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className='w-56' align='end' forceMount>
                    {/* forceMount keeps the dropdown in the DOM even when it’s closed, instead of unmounting it. */}
                    <DropdownMenuLabel className='font-normal'>
                        <div className='flex flex-col space-y-1'>
                            <p className='text-sm font-medium leading-none'>
                                {session.user?.name}
                            </p>
                            <p className='text-xs leading-none text-muted-foreground'>
                                {session.user?.email}
                            </p>
                        </div>
                    </DropdownMenuLabel>

                    <div className='p-1 mb-1'>
                        <form action={signOutUser} className='w-full'>
                            <Button
                                type='submit'
                                className='w-full py-4 px-2 h-4 justify-start'
                                variant='ghost'
                            >
                                Sign Out
                            </Button>
                        </form>
                    </div>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
};

export default UserButton;