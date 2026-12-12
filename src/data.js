// All personal content lives here so it is easy to edit.
const dev = (slug) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${slug}/${slug}-original.svg`

export const person = {
  name: 'AAHASH',
  roles: ['Java Backend Developer', 'Spring Boot Developer', 'REST API Builder', 'Engineering Student'],
  intro: 'I build practical backend applications with Java and Spring Boot, and I am looking for opportunities to start my career as a software developer.',
  about: 'I am a B.E. Electronics and Instrumentation Engineering student at Bannari Amman Institute of Technology (2023–2027). I am passionate about software development, especially Java backend development. I have hands-on experience with Java, Spring Boot, REST APIs, Spring Security, Hibernate, and MySQL. I enjoy solving problems, learning new technologies, and building practical backend applications. I am looking for opportunities to start my career as a software developer.',
  email: 'aahashkittusamy@gmail.com',
  github: 'https://github.com/AAHASHA75',
  linkedin: 'https://www.linkedin.com/in/aahash-kittusamy-a1265832b/',
}

export const floaters = [dev('java'), dev('spring'), dev('mysql'), dev('git')]

export const skills = [
  { group: 'Programming Languages', items: [
    { name: 'Java', icon: dev('java') }, { name: 'C', icon: dev('c') }, { name: 'C++', icon: dev('cplusplus') },
    { name: 'Python', icon: dev('python') }, { name: 'SQL' } ] },
  { group: 'Backend Technologies', items: [
    { name: 'Spring Boot', icon: dev('spring') }, { name: 'Spring Security', icon: dev('spring') },
    { name: 'Spring Data JPA', icon: dev('spring') }, { name: 'Hibernate', icon: dev('hibernate') }, { name: 'REST APIs' } ] },
  { group: 'Databases', items: [{ name: 'MySQL', icon: dev('mysql') }] },
  { group: 'Core Concepts', items: [{ name: 'OOP' }, { name: 'DSA' }, { name: 'DBMS' }] },
  { group: 'Development Tools', items: [
    { name: 'Git', icon: dev('git') }, { name: 'GitHub', icon: dev('github') },
    { name: 'Postman', icon: dev('postman') }, { name: 'Maven', icon: dev('maven') } ] },
]

export const projects = [
  { name: 'Bank Management System', tech: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'MySQL'],
    desc: 'A backend banking application with separate Admin and Customer roles.',
    features: ['Customer registration and authentication', 'Account creation and management', 'Deposit and withdrawal operations',
      'Money transfers between accounts', 'Transaction history and mini statements', 'Admin management of customers and accounts',
      'Secure authentication and role-based authorization'],
    github: 'https://github.com/AAHASHA75/bank_management_System-backend' },
  { name: 'Contact Management System', tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL'],
    desc: 'A REST API-based contact management application.',
    features: ['Create, read, update, and delete contacts', 'DTO validation', 'Pagination using Page and Pageable',
      'Soft deletion', 'Duplicate phone number validation', 'Global exception handling'],
    github: 'https://github.com/AAHASHA75/Contact-Management-System-backend' },
  { name: 'Citizen Grievance Management Portal', tech: ['MongoDB', 'Database Design', 'MERN Stack'],
    desc: 'Contributed to database design for a citizen grievance management application.',
    features: ['Designed database structures for citizen complaints', 'Organized department and officer information',
      'Supported grievance tracking', 'Structured data for efficient grievance management'] },
]

// Ordered from school to college
export const education = [
  { school: 'Rajalakshmi Genguswamy Matriculation Higher Secondary School', level: '10th (Secondary Education)', place: 'Pethappampatti', icon: '📘' },
  { school: 'Sri Kannika Parameswari High School', level: '12th (Higher Secondary Education)', place: 'Udumalpet', icon: '📗' },
  { school: 'Bannari Amman Institute of Technology', level: 'B.E. Electronics and Instrumentation Engineering', place: '2023–2027 · CGPA 7.51', icon: '🎓' },
]

export const profiles = [
  { name: 'LeetCode', file: 'leetcode', desc: 'Problem solving and data structures practice.', url: 'https://leetcode.com/u/AAHASHA75/' },
  { name: 'HackerRank', file: 'hackerrank', desc: 'Coding challenges and skill practice.', url: 'https://www.hackerrank.com/profile/aahash_k' },
  { name: 'CodeChef', file: 'codechef', desc: 'Competitive programming practice.', url: 'https://www.codechef.com/users/aahash_k' },
  { name: 'GeeksforGeeks', file: 'geeksforgeeks', desc: 'Algorithms and computer science practice.', url: 'https://www.geeksforgeeks.org/profile/aahashkioh3p?tab=activity' },
]

// Add a new certificate: put the image in src/assets/certificates/ and add one line here.
// "file" = image file name WITHOUT .png
export const certificates = [
  { title: 'SQL for Beginners: Learn SQL using MySQL and Database Design', issuer: 'Scaler Topics', date: '25 January 2026', file: 'sql-mysql' },
  { title: 'Java DSA Course - Master the Fundamentals and Beyond', issuer: 'Scaler Topics', date: '10 December 2025', file: 'java-dsa' },
  { title: 'Object Oriented Programming in Java', issuer: 'Scaler Topics', date: '12 December 2025', file: 'java-oop' },
]