import { LoaderIcon } from 'lucide-react'
import React from 'react'
import { useThemeStore } from '../store/useThemeStore'

const PageLoader = () => {
  const {theme}=useThemeStore();
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 text-white
    ' data-theme={theme}>
        <LoaderIcon className='animate-spin h-12 w-12' />
      
    </div>
  )
}

export default PageLoader
