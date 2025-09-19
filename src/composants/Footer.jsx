import React from 'react'

function Footer({tasks}) {
  return (
    <footer className="bg-gray-800 text-center py-4 mt-6 text-sm text-gray-400">
  <p>✅ {tasks.filter((t) => t.done).length} terminée(s) | 📝 {tasks.length} au total</p>
</footer>
  )
}

export default Footer