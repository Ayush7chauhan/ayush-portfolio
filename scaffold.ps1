$dirs = @(
    "public",
    "src/assets/images/profile",
    "src/assets/images/projects",
    "src/assets/images/backgrounds",
    "src/assets/icons",
    "src/assets/logos",
    "src/components/common",
    "src/components/layout",
    "src/components/sections/hero",
    "src/components/sections/about",
    "src/components/sections/skills",
    "src/components/sections/projects",
    "src/components/sections/education",
    "src/components/sections/resume",
    "src/components/sections/contact",
    "src/components/project-details",
    "src/pages",
    "src/routes",
    "src/data",
    "src/types",
    "src/services",
    "src/hooks",
    "src/utils",
    "src/styles"
)

foreach ($d in $dirs) {
    if (-not (Test-Path $d)) {
        New-Item -ItemType Directory -Force -Path $d | Out-Null
    }
}

$files = @(
    "public/favicon.ico", "public/profile.jpg", "public/og-image.png", "public/resume.pdf",
    "src/assets/images/profile/ayush-profile.png",
    "src/assets/images/projects/invocraft-admin.png",
    "src/assets/images/projects/invocraft-billing.png",
    "src/assets/images/projects/merchant-inventory.png",
    "src/assets/images/backgrounds/hero-bg.png",
    "src/components/common/Button.tsx", "src/components/common/Container.tsx", 
    "src/components/common/SectionTitle.tsx", "src/components/common/Badge.tsx", 
    "src/components/common/Card.tsx", "src/components/common/Input.tsx", 
    "src/components/common/Textarea.tsx", "src/components/common/SocialIcon.tsx", 
    "src/components/common/Loader.tsx",
    "src/components/layout/Navbar.tsx", "src/components/layout/MobileMenu.tsx", 
    "src/components/layout/Footer.tsx", "src/components/layout/MainLayout.tsx",
    "src/components/sections/hero/HeroSection.tsx",
    "src/components/sections/about/AboutSection.tsx",
    "src/components/sections/skills/SkillsSection.tsx", "src/components/sections/skills/SkillCard.tsx", "src/components/sections/skills/SkillCategory.tsx",
    "src/components/sections/projects/ProjectsSection.tsx", "src/components/sections/projects/ProjectCard.tsx", "src/components/sections/projects/ProjectGrid.tsx", "src/components/sections/projects/ProjectTags.tsx",
    "src/components/sections/education/EducationSection.tsx", "src/components/sections/education/EducationCard.tsx",
    "src/components/sections/resume/ResumeSection.tsx",
    "src/components/sections/contact/ContactSection.tsx", "src/components/sections/contact/ContactForm.tsx",
    "src/components/project-details/ProjectHero.tsx", "src/components/project-details/ProjectOverview.tsx", "src/components/project-details/ProjectFeatures.tsx", "src/components/project-details/ProjectTechStack.tsx", "src/components/project-details/ProjectGallery.tsx",
    "src/pages/Home.tsx", "src/pages/Projects.tsx", "src/pages/ProjectDetails.tsx", "src/pages/Resume.tsx", "src/pages/Contact.tsx", "src/pages/NotFound.tsx",
    "src/routes/AppRoutes.tsx",
    "src/data/profileData.ts", "src/data/skillsData.ts", "src/data/projectsData.ts", "src/data/educationData.ts", "src/data/socialLinks.ts",
    "src/types/profile.ts", "src/types/project.ts", "src/types/skill.ts", "src/types/education.ts", "src/types/contact.ts",
    "src/services/api.ts",
    "src/hooks/useScrollSpy.ts", "src/hooks/useTheme.ts",
    "src/utils/constants.ts", "src/utils/helpers.ts", "src/utils/scrollToSection.ts", "src/utils/seo.ts",
    "src/styles/animations.css",
    "src/vite-env.d.ts"
)

foreach ($f in $files) {
    if (-not (Test-Path $f)) {
        if ($f.EndsWith(".tsx")) {
            $name = [System.IO.Path]::GetFileNameWithoutExtension($f)
            $content = "import React from 'react';`n`nexport const $name = () => {`n  return (`n    <div>$name Component</div>`n  );`n};`n"
            Set-Content -Path $f -Value $content
        } elseif ($f.EndsWith(".ts") -and -not $f.EndsWith(".d.ts")) {
            Set-Content -Path $f -Value "// $f`nexport {};`n"
        } else {
            New-Item -ItemType File -Force -Path $f | Out-Null
        }
    }
}
