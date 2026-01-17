import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { AppData } from '../types';

interface DownloadCVButtonProps {
  data: AppData;
  className?: string;
  variant?: 'primary' | 'secondary' | 'icon';
}

const DownloadCVButton: React.FC<DownloadCVButtonProps> = ({ data, className = '', variant = 'primary' }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  
  const baseStyles = "transition-all duration-300 cursor-pointer flex items-center justify-center";
  
  const variants = {
    primary: "inline-flex gap-2 px-6 py-3 rounded-xl font-semibold backdrop-blur-md bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/30 shadow-lg shadow-black/5 hover:scale-[1.02] hover:shadow-cyan-500/10",
    secondary: "inline-flex gap-2 px-6 py-3 rounded-xl font-semibold backdrop-blur-md bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 hover:border-cyan-500/30",
    icon: "p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 hover:border-white/20 active:scale-95"
  };

  const generatePDF = async () => {
    setIsGenerating(true);
    // Small delay to allow UI to update
    await new Promise(resolve => setTimeout(resolve, 100));

    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      let yPos = 20;
      const margin = 20;
      
      // -- HEADER --
      doc.setFontSize(24);
      doc.setFont("helvetica", "bold");
      doc.text(data.profile.name.toUpperCase(), margin, yPos);
      yPos += 10;

      doc.setFontSize(14);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(100);
      doc.text(data.profile.role, margin, yPos);
      yPos += 8;

      // Contact Links
      doc.setFontSize(9);
      doc.setTextColor(130);
      const contactLinks = [
        data.profile.social.email,
        data.profile.social.linkedin ? "LinkedIn" : "",
        data.profile.social.github ? "GitHub" : ""
      ].filter(Boolean).join("  |  ");
      doc.text(contactLinks, margin, yPos);
      yPos += 10;

      // Divider
      doc.setDrawColor(220);
      doc.line(margin, yPos, pageWidth - margin, yPos);
      yPos += 12;

      // Helper function for Section Titles
      const addSectionTitle = (title: string) => {
        if (yPos > 270) { doc.addPage(); yPos = 20; }
        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(0);
        doc.text(title.toUpperCase(), margin, yPos);
        yPos += 2;
        doc.setDrawColor(200);
        doc.line(margin, yPos, margin + 30, yPos); // Short underline
        yPos += 10;
      };

      const checkPageBreak = (spaceNeeded: number) => {
        if (yPos + spaceNeeded > 280) {
          doc.addPage();
          yPos = 20;
        }
      };

      // -- SUMMARY --
      if (data.profile.bio) {
        addSectionTitle("Professional Summary");
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(60);
        const splitBio = doc.splitTextToSize(data.profile.bio, pageWidth - 2 * margin);
        checkPageBreak(splitBio.length * 5);
        doc.text(splitBio, margin, yPos);
        yPos += splitBio.length * 5 + 10;
      }

      // -- SKILLS --
      addSectionTitle("Technical Skills");
      doc.setFontSize(10);
      doc.setTextColor(60);
      const skillsText = data.skills.map(s => s.name).join(" • ");
      const splitSkills = doc.splitTextToSize(skillsText, pageWidth - 2 * margin);
      checkPageBreak(splitSkills.length * 5);
      doc.text(splitSkills, margin, yPos);
      yPos += splitSkills.length * 5 + 10;

      // -- PROJECTS --
      addSectionTitle("Key Projects");
      data.projects.forEach(p => {
        checkPageBreak(35);
        doc.setFontSize(11);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(0);
        doc.text(p.title, margin, yPos);
        yPos += 5;

        doc.setFontSize(9);
        doc.setFont("helvetica", "italic");
        doc.setTextColor(100);
        doc.text(p.tags.join(" | "), margin, yPos);
        yPos += 5;

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(60);
        const desc = doc.splitTextToSize(p.description, pageWidth - 2 * margin);
        doc.text(desc, margin, yPos);
        yPos += desc.length * 5 + 8;
      });

      // -- EDUCATION --
      addSectionTitle("Education");
      data.education.forEach(edu => {
        checkPageBreak(25);
        doc.setFontSize(11);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(0);
        doc.text(edu.institution, margin, yPos);
        
        // Date aligned right
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(100);
        const dateText = edu.year;
        const dateWidth = doc.getTextWidth(dateText);
        doc.text(dateText, pageWidth - margin - dateWidth, yPos);
        
        yPos += 5;
        doc.setFont("helvetica", "italic");
        doc.setTextColor(60);
        doc.text(edu.degree, margin, yPos);
        yPos += 10;
      });

      // -- CERTIFICATES --
      if (data.certificates.length > 0) {
        addSectionTitle("Certifications");
        data.certificates.forEach(cert => {
          checkPageBreak(15);
          doc.setFontSize(10);
          doc.setFont("helvetica", "bold");
          doc.setTextColor(40);
          doc.text(cert.title, margin, yPos);
          
          const dateText = cert.date;
          const dateWidth = doc.getTextWidth(dateText);
          doc.setFont("helvetica", "normal");
          doc.setTextColor(100);
          doc.text(dateText, pageWidth - margin - dateWidth, yPos);

          yPos += 5;
          doc.setFontSize(9);
          doc.text(cert.issuer, margin, yPos);
          yPos += 8;
        });
      }

      // -- FOOTER --
      const pageCount = (doc as any).internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text(
          `Generated from ${data.profile.name}'s Portfolio`,
          pageWidth / 2,
          doc.internal.pageSize.getHeight() - 10,
          { align: 'center' }
        );
      }

      doc.save(`${data.profile.name.replace(/\s+/g, '_')}_CV.pdf`);
    } catch (error) {
      console.error("PDF generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <button 
        onClick={generatePDF}
        className={`${className} ${baseStyles} ${variants[variant]}`}
        disabled={isGenerating}
        title="Download Resume"
        aria-label="Download CV"
    >
        {isGenerating ? (
            variant === 'icon' ? <Loader2 className="w-4 h-4 animate-spin" /> : (
            <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Building PDF...</span>
            </>
            )
        ) : (
            variant === 'icon' ? <Download className="w-4 h-4" /> : (
            <>
                <Download className="w-4 h-4" />
                <span>Download CV</span>
            </>
            )
        )}
    </button>
  );
};

export default DownloadCVButton;