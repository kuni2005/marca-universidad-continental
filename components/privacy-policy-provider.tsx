'use client'

import { useState, useEffect } from 'react'
import PrivacyPolicyModal from './privacy-policy-modal'

export function PrivacyPolicyProvider({ children }: { children: React.ReactNode }) {
  const [isPrivacyPolicyModalOpen, setIsPrivacyPolicyModalOpen] = useState(false)
  
  useEffect(() => {
    // Listener para abrir el modal desde cualquier lugar
    const handleOpenPrivacyPolicy = () => {
      setIsPrivacyPolicyModalOpen(true)
    }
    
    document.addEventListener('open-privacy-policy', handleOpenPrivacyPolicy)
    
    return () => {
      document.removeEventListener('open-privacy-policy', handleOpenPrivacyPolicy)
    }
  }, [])
  
  return (
    <>
      {children}
      <PrivacyPolicyModal 
        isOpen={isPrivacyPolicyModalOpen} 
        onClose={() => setIsPrivacyPolicyModalOpen(false)} 
      />
    </>
  )
}
