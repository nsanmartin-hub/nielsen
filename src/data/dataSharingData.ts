export interface Video {
  id: string
  title: string
  description: string
  duration: string
  thumbnail_url: string
  category: string
}

export interface Download {
  id: string
  title: string
  type: 'PDF' | 'XLSX' | 'DOCX'
  size: string
  icon: string
  download_url: string
}

export interface Article {
  id: string
  title: string
  summary: string
  tag: string
  date: string
  cover_url: string
}

export const popularTags = [
  'Getting Started',
  'Reporting',
  'Field Sales',
  'Troubleshooting'
]

export const videos: Video[] = [
  {
    id: '1',
    title: 'Introduction to POS Reporting Portal',
    description: 'Learn the basics of navigating and using the POS Reporting Portal to access your data efficiently.',
    duration: '5:32',
    thumbnail_url: 'https://via.placeholder.com/320x180/003A8F/FFFFFF?text=Video+1',
    category: 'Getting Started'
  },
  {
    id: '2',
    title: 'Creating Custom Reports',
    description: 'Step-by-step guide on how to create and customize reports according to your business needs.',
    duration: '12:15',
    thumbnail_url: 'https://via.placeholder.com/320x180/0057B8/FFFFFF?text=Video+2',
    category: 'Reporting'
  },
  {
    id: '3',
    title: 'Field Sales Best Practices',
    description: 'Discover proven strategies and best practices for managing field sales operations effectively.',
    duration: '8:47',
    thumbnail_url: 'https://via.placeholder.com/320x180/6A1B9A/FFFFFF?text=Video+3',
    category: 'Field Sales'
  },
  {
    id: '4',
    title: 'Troubleshooting Common Issues',
    description: 'Learn how to identify and resolve common issues you might encounter while using the portal.',
    duration: '6:20',
    thumbnail_url: 'https://via.placeholder.com/320x180/C62828/FFFFFF?text=Video+4',
    category: 'Troubleshooting'
  },
  {
    id: '5',
    title: 'Advanced Reporting Features',
    description: 'Explore advanced features and techniques for creating comprehensive business reports.',
    duration: '15:30',
    thumbnail_url: 'https://via.placeholder.com/320x180/2E7D32/FFFFFF?text=Video+5',
    category: 'Reporting'
  },
  {
    id: '6',
    title: 'Getting Started with Data Analysis',
    description: 'A beginner-friendly guide to analyzing your POS data and extracting valuable insights.',
    duration: '10:05',
    thumbnail_url: 'https://via.placeholder.com/320x180/F9A825/FFFFFF?text=Video+6',
    category: 'Getting Started'
  }
]

export const downloads: Download[] = [
  {
    id: '1',
    title: 'POS Reporting User Guide',
    type: 'PDF',
    size: '2.4 MB',
    icon: '📄',
    download_url: '#'
  },
  {
    id: '2',
    title: 'Report Templates Collection',
    type: 'XLSX',
    size: '1.8 MB',
    icon: '📊',
    download_url: '#'
  },
  {
    id: '3',
    title: 'Field Sales Checklist',
    type: 'DOCX',
    size: '0.5 MB',
    icon: '📝',
    download_url: '#'
  },
  {
    id: '4',
    title: 'API Documentation',
    type: 'PDF',
    size: '3.2 MB',
    icon: '📘',
    download_url: '#'
  },
  {
    id: '5',
    title: 'Data Export Guide',
    type: 'PDF',
    size: '1.1 MB',
    icon: '📥',
    download_url: '#'
  }
]

export const articles: Article[] = [
  {
    id: '1',
    title: 'Best Practices for Data Accuracy',
    summary: 'Learn how to ensure data accuracy in your reports and avoid common mistakes that can lead to incorrect insights.',
    tag: 'Reporting',
    date: '2024-01-15',
    cover_url: 'https://via.placeholder.com/400x200/003A8F/FFFFFF?text=Article+1'
  },
  {
    id: '2',
    title: 'Optimizing Field Sales Performance',
    summary: 'Discover strategies to improve your field sales team\'s performance using data-driven insights from the portal.',
    tag: 'Field Sales',
    date: '2024-01-10',
    cover_url: 'https://via.placeholder.com/400x200/0057B8/FFFFFF?text=Article+2'
  },
  {
    id: '3',
    title: 'Getting Started: Your First Report',
    summary: 'A comprehensive guide for new users on how to create your first report and understand the key features.',
    tag: 'Getting Started',
    date: '2024-01-05',
    cover_url: 'https://via.placeholder.com/400x200/6A1B9A/FFFFFF?text=Article+3'
  },
  {
    id: '4',
    title: 'Common Troubleshooting Solutions',
    summary: 'Quick reference guide for resolving the most common issues users face when working with reports.',
    tag: 'Troubleshooting',
    date: '2023-12-28',
    cover_url: 'https://via.placeholder.com/400x200/C62828/FFFFFF?text=Article+4'
  },
  {
    id: '5',
    title: 'Advanced Filtering Techniques',
    summary: 'Master the art of filtering data to create precise reports that answer your specific business questions.',
    tag: 'Reporting',
    date: '2023-12-20',
    cover_url: 'https://via.placeholder.com/400x200/2E7D32/FFFFFF?text=Article+5'
  },
  {
    id: '6',
    title: 'Data Visualization Best Practices',
    summary: 'Learn how to present your data effectively using charts, graphs, and visualizations that tell a compelling story.',
    tag: 'Reporting',
    date: '2023-12-15',
    cover_url: 'https://via.placeholder.com/400x200/F9A825/FFFFFF?text=Article+6'
  }
]
