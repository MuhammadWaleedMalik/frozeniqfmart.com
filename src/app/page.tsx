"use client";

import React, { useState, useEffect } from 'react';
import Script from 'next/script';

const FrozenB2BHomePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [buyerModalOpen, setBuyerModalOpen] = useState(false);
  const [sellerModalOpen, setSellerModalOpen] = useState(false);
  const [scrollTopVisible, setScrollTopVisible] = useState(false);

  // Form states
  const [buyerFormData, setBuyerFormData] = useState({
    company: '', contact: '', email: '', phone: '', country: '', product: '',
    quantity: '', price: '', port: '', payment: '', notes: ''
  });
  const [sellerFormData, setSellerFormData] = useState({
    company: '', contact: '', email: '', country: '', years: '', capacity: '', notes: ''
  });
  const [selectedCerts, setSelectedCerts] = useState<string[]>([]);
  const [selectedBol, setSelectedBol] = useState('');
  const [buyerSubmitting, setBuyerSubmitting] = useState(false);
  const [sellerSubmitting, setSellerSubmitting] = useState(false);
  const [buyerSuccess, setBuyerSuccess] = useState(false);
  const [sellerSuccess, setSellerSuccess] = useState(false);

  const toggleCert = (certValue: string) => {
    if (selectedCerts.includes(certValue)) {
      setSelectedCerts(selectedCerts.filter(c => c !== certValue));
    } else {
      setSelectedCerts([...selectedCerts, certValue]);
    }
  };

  const handleBuyerChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setBuyerFormData({ ...buyerFormData, [e.target.name]: e.target.value });
  };

  const handleSellerChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setSellerFormData({ ...sellerFormData, [e.target.name]: e.target.value });
  };

  const handleBuyerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBuyerSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setBuyerSuccess(true);
      setBuyerSubmitting(false);
    }, 1000);
  };

  const handleSellerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBol) {
      alert('Please select whether you can provide export proof');
      return;
    }
    setSellerSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSellerSuccess(true);
      setSellerSubmitting(false);
    }, 1000);
  };

  // Close modals on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBuyerModalOpen(false);
        setSellerModalOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Handle scroll visibility for back to top button
  useEffect(() => {
    const handleScroll = () => {
      setScrollTopVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (buyerModalOpen || sellerModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [buyerModalOpen, sellerModalOpen]);

  return (
    <>
      <style jsx global>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --blue-deep:    #0A2540;
          --blue-mid:     #1A4F8A;
          --blue-bright:  #1E88E5;
          --blue-light:   #E8F4FD;
          --cyan:         #00B4D8;
          --cyan-dark:    #0090a8;
          --white:        #FFFFFF;
          --gray-50:      #F8FAFC;
          --gray-100:     #F1F5F9;
          --gray-200:     #E2E8F0;
          --gray-400:     #94A3B8;
          --gray-600:     #475569;
          --gray-800:     #1E293B;
          --green:        #10B981;
          --green-light:  #D1FAE5;
          --gold:         #F59E0B;
          --shadow-sm:    0 1px 3px rgba(0,0,0,.08);
          --shadow-md:    0 4px 16px rgba(0,0,0,.10);
          --shadow-lg:    0 20px 60px rgba(0,0,0,.18);
          --radius:       12px;
          --radius-lg:    20px;
          --transition:   all .25s cubic-bezier(.4,0,.2,1);
        }

        html { scroll-behavior: smooth; }
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          color: var(--gray-800);
          background: var(--white);
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
        }
        img { max-width: 100%; display: block; }
        a { text-decoration: none; color: inherit; }

        /* Navigation */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
          background: rgba(10,37,64,.97);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255,255,255,.08);
          padding: 0 24px;
        }
        .nav-inner {
          max-width: 1280px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          height: 68px;
        }
        .nav-logo-img { height: 52px; width: auto; display: block; }
        .nav-links {
          display: flex; align-items: center; gap: 32px; list-style: none;
        }
        .nav-links a {
          color: rgba(255,255,255,.75); font-size: .9rem; font-weight: 500;
          transition: var(--transition);
        }
        .nav-links a:hover { color: var(--white); }
        .nav-cta {
          background: var(--cyan); color: var(--blue-deep) !important;
          padding: 9px 20px; border-radius: 8px; font-weight: 700 !important;
          font-size: .85rem !important;
        }
        .nav-hamburger {
          display: none; flex-direction: column; gap: 5px;
          background: none; border: none; cursor: pointer; padding: 4px;
        }
        .nav-hamburger span {
          width: 24px; height: 2px; background: var(--white); border-radius: 2px;
          display: block;
        }
        @media (max-width: 768px) {
          .nav-hamburger { display: flex; }
          .nav-links {
            display: none; position: absolute; top: 68px; left: 0; right: 0;
            background: var(--blue-deep); flex-direction: column; gap: 0;
            border-top: 1px solid rgba(255,255,255,.1);
            padding: 8px 0;
          }
          .nav-links.open { display: flex; }
          .nav-links li { width: 100%; }
          .nav-links a { display: block; padding: 14px 24px; border-bottom: 1px solid rgba(255,255,255,.05); }
        }

        /* Hero */
        .hero {
          background: linear-gradient(155deg, #061a30 0%, #0A2540 40%, #0d3366 75%, #0e2a4a 100%);
          padding: 136px 24px 80px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .hero::before {
          content: '';
          position: absolute; inset: 0;
          background: radial-gradient(ellipse 80% 60% at 50% 100%, rgba(0,180,216,.12) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-inner { max-width: 860px; margin: 0 auto; position: relative; z-index: 1; }
        .hero-est {
          display: inline-flex; align-items: center; gap: 10px;
          background: rgba(245,158,11,.12); border: 1px solid rgba(245,158,11,.3);
          color: var(--gold); font-size: .8rem; font-weight: 700;
          letter-spacing: .8px; text-transform: uppercase;
          padding: 7px 18px; border-radius: 30px; margin-bottom: 28px;
        }
        .hero-est-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--gold); flex-shrink: 0; }
        .hero-headline {
          font-size: clamp(2rem, 5vw, 3.4rem);
          font-weight: 900; line-height: 1.1; letter-spacing: -.03em;
          color: var(--white); margin-bottom: 22px;
        }
        .hero-headline .highlight {
          background: linear-gradient(90deg, var(--cyan), #90e0ef);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-sub {
          font-size: clamp(1rem, 1.8vw, 1.2rem);
          color: rgba(255,255,255,.7); line-height: 1.8;
          max-width: 620px; margin: 0 auto 48px;
        }
        .hero-stats {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 2px; margin-bottom: 52px;
          background: rgba(255,255,255,.06);
          border: 1px solid rgba(255,255,255,.1);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .hero-stat { padding: 24px 16px; text-align: center; background: rgba(255,255,255,.03); transition: background .2s; }
        .hero-stat:hover { background: rgba(255,255,255,.07); }
        .hero-stat-value {
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          font-weight: 900; letter-spacing: -.03em;
          color: var(--white); line-height: 1;
        }
        .hero-stat-label {
          font-size: .72rem; color: rgba(255,255,255,.55);
          font-weight: 600; letter-spacing: .5px; text-transform: uppercase;
          margin-top: 6px;
        }
        @media (max-width: 640px) {
          .hero-stats { grid-template-columns: repeat(2, 1fr); }
          .hero-stat:nth-child(3) { border-left: none; }
          .hero-stat:nth-child(3), .hero-stat:nth-child(4) { border-top: 1px solid rgba(255,255,255,.08); }
        }

        /* Split Section */
        .split-section { padding: 0 24px; margin-top: -48px; position: relative; z-index: 10; }
        .split-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .split-card {
          border-radius: var(--radius-lg); padding: 48px 44px;
          display: flex; flex-direction: column; box-shadow: var(--shadow-lg);
          transition: transform .3s, box-shadow .3s;
        }
        .split-card:hover { transform: translateY(-4px); box-shadow: 0 28px 70px rgba(0,0,0,.22); }
        .split-card--buyer { background: var(--white); border: 1px solid var(--gray-200); }
        .split-card--seller { background: linear-gradient(145deg, var(--blue-deep) 0%, #0d3366 100%); border: 1px solid rgba(255,255,255,.08); }
        .split-badge {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: .72rem; font-weight: 800; letter-spacing: .7px;
          text-transform: uppercase; padding: 6px 14px; border-radius: 20px;
          margin-bottom: 24px; width: fit-content;
        }
        .split-badge--buyer { background: var(--blue-light); color: var(--blue-mid); }
        .split-badge--seller { background: rgba(0,180,216,.15); color: var(--cyan); }
        .split-title {
          font-size: clamp(1.4rem, 2.2vw, 1.9rem);
          font-weight: 800; letter-spacing: -.02em; line-height: 1.2;
          margin-bottom: 14px;
        }
        .split-card--buyer .split-title { color: var(--blue-deep); }
        .split-card--seller .split-title { color: var(--white); }
        .split-desc { font-size: .97rem; line-height: 1.75; margin-bottom: 30px; }
        .split-card--buyer .split-desc { color: var(--gray-600); }
        .split-card--seller .split-desc { color: rgba(255,255,255,.7); }
        .split-points { list-style: none; display: flex; flex-direction: column; gap: 12px; margin-bottom: 36px; }
        .split-point { display: flex; align-items: flex-start; gap: 12px; font-size: .9rem; line-height: 1.5; }
        .split-card--buyer .split-point { color: var(--gray-700); }
        .split-card--seller .split-point { color: rgba(255,255,255,.8); }
        .split-point-check {
          width: 20px; height: 20px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: .65rem; font-weight: 800; flex-shrink: 0; margin-top: 2px;
        }
        .split-card--buyer .split-point-check { background: var(--green-light); color: var(--green); }
        .split-card--seller .split-point-check { background: rgba(0,180,216,.2); color: var(--cyan); }
        .split-cta {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 17px 34px; border-radius: var(--radius);
          font-size: 1rem; font-weight: 700; cursor: pointer;
          border: none; transition: var(--transition);
          width: 100%; justify-content: center; margin-top: auto;
        }
        .split-cta--buyer {
          background: linear-gradient(135deg, var(--blue-deep), var(--blue-mid));
          color: var(--white); box-shadow: 0 6px 24px rgba(10,37,64,.3);
        }
        .split-cta--buyer:hover { background: linear-gradient(135deg, #0d3366, var(--blue-mid)); transform: translateY(-2px); }
        .split-cta--seller {
          background: linear-gradient(135deg, var(--cyan), #00cef5);
          color: var(--blue-deep); box-shadow: 0 6px 24px rgba(0,180,216,.35);
        }
        .split-cta--seller:hover { transform: translateY(-2px); }
        @media (max-width: 768px) {
          .split-inner { grid-template-columns: 1fr; }
          .split-card { padding: 36px 28px; }
          .split-section { margin-top: -32px; }
        }

        /* Credibility Band */
        .cred-band {
          background: var(--gray-50);
          border-top: 1px solid var(--gray-200);
          border-bottom: 1px solid var(--gray-200);
          padding: 56px 24px;
          margin-top: 80px;
        }
        .cred-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; }
        .cred-text h2 {
          font-size: clamp(1.5rem, 2.5vw, 2.1rem);
          font-weight: 800; color: var(--blue-deep);
          letter-spacing: -.02em; line-height: 1.2; margin-bottom: 16px;
        }
        .cred-text p { font-size: .97rem; color: var(--gray-600); line-height: 1.8; margin-bottom: 14px; }
        .cred-facts { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .cred-fact {
          background: var(--white); border: 1px solid var(--gray-200);
          border-radius: var(--radius); padding: 22px 20px;
          text-align: center; transition: var(--transition);
        }
        .cred-fact:hover { border-color: var(--blue-bright); box-shadow: var(--shadow-md); transform: translateY(-2px); }
        .cred-fact-value { font-size: 1.75rem; font-weight: 900; color: #000; letter-spacing: -.03em; line-height: 1; }
        .cred-fact-label { font-size: .75rem; color: var(--gray-600); font-weight: 600; text-transform: uppercase; letter-spacing: .5px; margin-top: 6px; }
        @media (max-width: 860px) { .cred-inner { grid-template-columns: 1fr; gap: 40px; } }

        /* How It Works */
        .section { padding: 88px 24px; }
        .section-inner { max-width: 1100px; margin: 0 auto; }
        .section-label {
          text-align: center; font-size: .75rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: 1.2px; color: var(--blue-bright);
          margin-bottom: 10px;
        }
        .section-title {
          text-align: center; font-size: clamp(1.5rem, 3vw, 2.2rem);
          font-weight: 800; color: var(--blue-deep);
          letter-spacing: -.02em; margin-bottom: 14px; line-height: 1.2;
        }
        .section-subtitle {
          text-align: center; font-size: .97rem; color: var(--gray-600);
          max-width: 540px; margin: 0 auto 56px; line-height: 1.75;
        }
        .hiw-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
        .hiw-card {
          background: var(--white); border: 1px solid var(--gray-200);
          border-radius: var(--radius-lg); padding: 36px 30px;
          position: relative; transition: var(--transition);
        }
        .hiw-card:hover { border-color: var(--blue-bright); box-shadow: var(--shadow-md); transform: translateY(-4px); }
        .hiw-step {
          position: absolute; top: -16px; left: 28px;
          background: var(--blue-deep); color: var(--white);
          width: 32px; height: 32px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: .8rem; font-weight: 800;
        }
        .hiw-icon {
          width: 52px; height: 52px; border-radius: 12px;
          background: var(--blue-light); display: flex; align-items: center; justify-content: center;
          margin-bottom: 18px;
        }
        .hiw-icon svg { width: 26px; height: 26px; stroke: var(--blue-mid); }
        .hiw-title { font-size: 1rem; font-weight: 700; color: var(--blue-deep); margin-bottom: 8px; }
        .hiw-desc { font-size: .88rem; color: var(--gray-600); line-height: 1.7; }
        @media (max-width: 768px) { .hiw-grid { grid-template-columns: 1fr; } }

        /* CTA Band */
        .cta-band {
          background: linear-gradient(135deg, var(--blue-deep) 0%, #0d3366 100%);
          padding: 80px 24px; text-align: center;
        }
        .cta-band-inner { max-width: 800px; margin: 0 auto; }
        .cta-band h2 {
          font-size: clamp(1.5rem, 3vw, 2.2rem); font-weight: 800;
          color: var(--white); margin-bottom: 14px; letter-spacing: -.02em;
        }
        .cta-band p {
          color: rgba(255,255,255,.7); font-size: 1.05rem;
          margin-bottom: 40px; max-width: 500px; margin-left: auto; margin-right: auto;
          line-height: 1.75;
        }
        .cta-band-buttons { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
        .btn-ghost {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 16px 32px; border-radius: var(--radius);
          font-size: 1rem; font-weight: 700; cursor: pointer;
          border: 2px solid rgba(255,255,255,.3); color: var(--white);
          background: transparent; transition: var(--transition);
        }
        .btn-ghost:hover { border-color: var(--white); background: rgba(255,255,255,.08); }
        .btn-cyan {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 16px 32px; border-radius: var(--radius);
          font-size: 1rem; font-weight: 700; cursor: pointer;
          border: none; background: var(--cyan); color: var(--blue-deep);
          box-shadow: 0 8px 32px rgba(0,180,216,.4); transition: var(--transition);
        }
        .btn-cyan:hover { background: #00cef5; transform: translateY(-2px); }

        /* Footer */
        .footer {
          background: var(--blue-deep); border-top: 1px solid rgba(255,255,255,.06);
          padding: 48px 24px 32px;
        }
        .footer-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; }
        .footer-brand p { color: rgba(255,255,255,.5); font-size: .85rem; margin-top: 12px; line-height: 1.75; max-width: 270px; }
        .footer-col h4 { color: rgba(255,255,255,.85); font-size: .8rem; font-weight: 700; text-transform: uppercase; letter-spacing: .8px; margin-bottom: 14px; }
        .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .footer-col ul a { color: rgba(255,255,255,.45); font-size: .83rem; transition: var(--transition); }
        .footer-col ul a:hover { color: var(--cyan); }
        .footer-bottom {
          max-width: 1100px; margin: 28px auto 0;
          padding-top: 22px; border-top: 1px solid rgba(255,255,255,.06);
          display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
        }
        .footer-bottom p { color: rgba(255,255,255,.3); font-size: .78rem; }
        .footer-bottom a { color: rgba(255,255,255,.35); font-size: .78rem; transition: var(--transition); }
        .footer-bottom a:hover { color: var(--cyan); }
        @media (max-width: 768px) { .footer-inner { grid-template-columns: 1fr 1fr; gap: 32px; } }
        @media (max-width: 480px) { .footer-inner { grid-template-columns: 1fr; } }

        /* Scroll Top */
        .scroll-top {
          position: fixed; bottom: 28px; right: 28px; z-index: 500;
          width: 44px; height: 44px; border-radius: 50%;
          background: var(--blue-deep); color: var(--white);
          border: 1px solid rgba(255,255,255,.2);
          font-size: 1.1rem; cursor: pointer; transition: var(--transition);
          display: flex; align-items: center; justify-content: center;
          opacity: 0; pointer-events: none; box-shadow: var(--shadow-md);
        }
        .scroll-top.visible { opacity: 1; pointer-events: all; }
        .scroll-top:hover { background: var(--blue-mid); transform: translateY(-2px); }

        /* Modal */
        .modal-overlay {
          display: none; position: fixed; inset: 0; z-index: 9999;
          background: rgba(10,37,64,.65);
          backdrop-filter: blur(8px);
          align-items: center; justify-content: center; padding: 24px;
        }
        .modal-overlay.active { display: flex; }
        .modal {
          background: var(--white); border-radius: var(--radius-lg);
          width: 100%; max-width: 620px; max-height: 90vh; overflow-y: auto;
          box-shadow: var(--shadow-lg);
          animation: modal-in .3s cubic-bezier(.34,1.56,.64,1);
        }
        @keyframes modal-in {
          from { opacity: 0; transform: scale(.93) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .modal-header { padding: 32px 36px 24px; border-bottom: 1px solid var(--gray-200); display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
        .modal-badge {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: .72rem; font-weight: 700; text-transform: uppercase;
          letter-spacing: .8px; padding: 4px 12px; border-radius: 20px; margin-bottom: 10px;
        }
        .modal-badge--buyer { background: var(--blue-light); color: var(--blue-mid); }
        .modal-badge--seller { background: #e0f7fa; color: #006064; }
        .modal-title { font-size: 1.35rem; font-weight: 800; color: var(--blue-deep); letter-spacing: -.3px; line-height: 1.2; }
        .modal-subtitle { font-size: .88rem; color: var(--gray-600); margin-top: 6px; }
        .modal-close {
          background: var(--gray-100); border: none; cursor: pointer;
          width: 34px; height: 34px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.1rem; color: var(--gray-600); flex-shrink: 0; transition: var(--transition);
        }
        .modal-close:hover { background: var(--gray-200); }
        .modal-body { padding: 28px 36px 36px; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .form-group { display: flex; flex-direction: column; gap: 6px; }
        .form-group--full { grid-column: 1 / -1; }
        .form-label { font-size: .8rem; font-weight: 600; color: var(--gray-800); text-transform: uppercase; letter-spacing: .4px; }
        .form-label span { color: #e53e3e; }
        .form-input, .form-select, .form-textarea {
          width: 100%; padding: 11px 14px; border: 1.5px solid var(--gray-200);
          border-radius: 8px; font-size: .92rem; font-family: inherit;
          color: var(--gray-800); background: var(--white); outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--blue-bright); box-shadow: 0 0 0 3px rgba(30,136,229,.12); }
        .form-textarea { resize: vertical; min-height: 90px; }
        .form-select {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2394A3B8' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat; background-position: right 14px center; padding-right: 40px;
          -webkit-appearance: none; appearance: none;
        }
        .cert-grid { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 4px; }
        .cert-option {
          display: flex; align-items: center; gap: 8px;
          border: 1.5px solid var(--gray-200); border-radius: 8px;
          padding: 8px 14px; cursor: pointer; transition: var(--transition);
          user-select: none;
        }
        .cert-option input { display: none; }
        .cert-check { font-size: .75rem; color: transparent; transition: color .15s; }
        .cert-option.selected { background: var(--blue-light); border-color: var(--blue-bright); }
        .cert-option.selected .cert-check { color: var(--blue-bright); }
        .cert-label { font-size: .85rem; font-weight: 600; color: var(--gray-700); }
        .radio-group { display: flex; flex-direction: column; gap: 10px; margin-top: 6px; }
        .radio-option {
          display: flex; align-items: center; gap: 12px;
          border: 1.5px solid var(--gray-200); border-radius: 8px;
          padding: 12px 16px; cursor: pointer; transition: var(--transition); user-select: none;
        }
        .radio-option input { display: none; }
        .radio-dot {
          width: 16px; height: 16px; border-radius: 50%;
          border: 2px solid var(--gray-400); flex-shrink: 0; transition: var(--transition);
        }
        .radio-option.selected { background: #e0f7fa; border-color: var(--cyan-dark); }
        .radio-option.selected .radio-dot { background: var(--cyan); border-color: var(--cyan); box-shadow: 0 0 0 3px rgba(0,180,216,.15); }
        .radio-label { font-size: .88rem; color: var(--gray-700); }
        .privacy-notice {
          display: flex; align-items: flex-start; gap: 12px;
          background: var(--gray-50); border: 1px solid var(--gray-200);
          border-radius: 10px; padding: 14px 16px; margin: 22px 0 18px;
        }
        .privacy-text { font-size: .8rem; color: var(--gray-600); line-height: 1.65; }
        .form-submit {
          width: 100%; padding: 15px 24px; border-radius: var(--radius);
          font-size: 1rem; font-weight: 700; cursor: pointer; border: none;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          transition: var(--transition);
        }
        .form-submit:disabled { opacity: .7; cursor: not-allowed; }
        .form-submit--buyer { background: linear-gradient(135deg, var(--blue-deep), var(--blue-mid)); color: var(--white); }
        .form-submit--seller { background: linear-gradient(135deg, var(--cyan), #00cef5); color: var(--blue-deep); }
        .spinner {
          display: none; width: 16px; height: 16px; border-radius: 50%;
          border: 2px solid rgba(255,255,255,.3); border-top-color: var(--white);
          animation: spin .7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .form-success { display: none; text-align: center; padding: 32px 0; }
        .form-success h3 { font-size: 1.3rem; font-weight: 800; color: var(--blue-deep); margin: 16px 0 10px; }
        @media (max-width: 540px) {
          .modal-header, .modal-body { padding-left: 22px; padding-right: 22px; }
          .form-grid { grid-template-columns: 1fr; }
          .form-group--full { grid-column: 1; }
        }
      `}</style>

      {/* Navigation */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <img decoding="async" src="https://www.frozenb2b.com/wp-content/uploads/2026/04/frozen-logo-v2-2.png" alt="FrozenB2B Since 2000" className="nav-logo-img" />
          </a>
          <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`} id="navLinks">
            <li><a href="#how-it-works">How It Works</a></li>
            <li><a href="/pricing">Pricing</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); setBuyerModalOpen(true); }} className="nav-cta">Submit RFQ</a></li>
          </ul>
          <button className="nav-hamburger" id="navHamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Open menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-est">
            <span className="hero-est-dot"></span>
            Established 2000 — 25 Years of Frozen Food Trade
          </div>
          <h1 className="hero-headline">
            The Global Frozen Food Industry’s<br />
            <span className="highlight">Most Trusted B2B Platform</span>
          </h1>
          <p className="hero-sub">
            From buying requests to supplier verification — we connect serious buyers and producers
            across the globe, backed by two decades of hands-on industry expertise.
          </p>
          <div className="hero-stats">
            <div className="hero-stat"><div className="hero-stat-value">20<span className="stat-accent">,000</span></div><div className="hero-stat-label">Industry Professionals</div></div>
            <div className="hero-stat"><div className="hero-stat-value">5<span className="stat-accent">,000+</span></div><div className="hero-stat-label">Newsletter Subscribers</div></div>
            <div className="hero-stat"><div className="hero-stat-value">4<span className="stat-accent">,000+</span></div><div className="hero-stat-label">Trade Opportunities Published</div></div>
            <div className="hero-stat"><div className="hero-stat-value">25<span className="stat-accent">yr</span></div><div className="hero-stat-label">In the Industry</div></div>
          </div>
        </div>
      </section>

      {/* Split CTA Cards */}
      <section className="split-section">
        <div className="split-inner">
          {/* Buyer Card */}
          <div className="split-card split-card--buyer">
            <div className="split-badge split-badge--buyer">🛒 For Buyers &amp; Importers</div>
            <h2 className="split-title">Looking to Source Frozen Products?</h2>
            <p className="split-desc">Submit your buying requirement once — we match you with verified, certified suppliers from our global network and manage the process from first contact to closed deal.</p>
            <ul className="split-points">
              <li className="split-point"><span className="split-point-check">✓</span>Matched with pre-vetted, certified suppliers only</li>
              <li className="split-point"><span className="split-point-check">✓</span>Response from our trade desk within 3-5 working days</li>
              <li className="split-point"><span className="split-point-check">✓</span>Your data is private — never shared without consent</li>
              <li className="split-point"><span className="split-point-check">✓</span>Access to 25 years of frozen food sourcing expertise</li>
            </ul>
            <button className="split-cta split-cta--buyer" onClick={() => setBuyerModalOpen(true)}>Submit a Buying Request (RFQ) <span className="cta-arrow">→</span></button>
          </div>

          {/* Seller Card */}
          <div className="split-card split-card--seller">
            <div className="split-badge split-badge--seller">🏠 For Suppliers &amp; Exporters</div>
            <h2 className="split-title">Ready to Reach Global Buyers?</h2>
            <p className="split-desc">Join our verified supplier network and connect with serious international importers who are actively looking for what you produce. No cold calls — just qualified leads.</p>
            <ul className="split-points">
              <li className="split-point"><span className="split-point-check">✓</span>Exposure to 20,000 frozen food professionals</li>
              <li className="split-point"><span className="split-point-check">✓</span>Featured in our 5,000+ subscriber trade newsletter</li>
              <li className="split-point"><span className="split-point-check">✓</span>Your profile &amp; data stay private — always your choice</li>
              <li className="split-point"><span className="split-point-check">✓</span>Earn a Verified Trust Score that builds buyer confidence</li>
            </ul>
            <button className="split-cta split-cta--seller" onClick={() => setSellerModalOpen(true)}>Apply as a Verified Supplier <span className="cta-arrow">→</span></button>
          </div>
        </div>
      </section>

      {/* Credibility Band */}
      <section className="cred-band" id="about">
        <div className="cred-inner">
          <div className="cred-text">
            <h2>Built on 25 Years of Real Industry Expertise</h2>
            <p>FrozenB2B isn't a startup — it's the evolution of <strong>over two decades of active trading and deep relationships</strong> in the global frozen food industry.</p>
            <p>We built a community of <strong>20,000 frozen food professionals</strong>, publish a newsletter trusted by <strong>5,000+ subscribers</strong>, and have facilitated over <strong>4,000 trade opportunities</strong>. Now we're channeling that network and expertise into a platform that makes every transaction safer, faster, and more transparent.</p>
          </div>
          <div className="cred-facts">
            <div className="cred-fact"><div className="cred-fact-value">2000</div><div className="cred-fact-label">Year Established</div></div>
            <div className="cred-fact"><div className="cred-fact-value">20K</div><div className="cred-fact-label">Professionals in Network</div></div>
            <div className="cred-fact"><div className="cred-fact-value">5K+</div><div className="cred-fact-label">Newsletter Subscribers</div></div>
            <div className="cred-fact"><div className="cred-fact-value">4K+</div><div className="cred-fact-label">Trade Opportunities</div></div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" id="how-it-works" style={{ background: 'var(--gray-50)' }}>
        <div className="section-inner">
          <div className="section-label">Simple Process</div>
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Three steps from first contact to closed deal — we handle the complexity so you can focus on the business.</p>
          <div className="hiw-grid">
            <div className="hiw-card">
              <div className="hiw-step">1</div>
              <div className="hiw-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"></path><rect x="9" y="3" width="6" height="4" rx="1"></rect><line x1="9" y1="12" x2="15" y2="12"></line><line x1="9" y1="16" x2="12" y2="16"></line></svg></div>
              <div className="hiw-title">Submit Your Request</div>
              <p className="hiw-desc">Buyers submit a product RFQ. Suppliers apply for verification. Our trade desk reviews every submission personally within 24 hours.</p>
            </div>
            <div className="hiw-card">
              <div className="hiw-step">2</div>
              <div className="hiw-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></div>
              <div className="hiw-title">Verification &amp; Matching</div>
              <p className="hiw-desc">We verify supplier credentials, certifications (BRC, IFS, HACCP), and export history — then match buyers with only the most relevant, qualified suppliers.</p>
            </div>
            <div className="hiw-card">
              <div className="hiw-step">3</div>
              <div className="hiw-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg></div>
              <div className="hiw-title">Managed Introduction &amp; Deal</div>
              <p className="hiw-desc">FrozenB2B facilitates the introduction, oversees quality control, and supports logistics coordination — ensuring a safe, transparent transaction from start to finish.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="cta-band">
        <div className="cta-band-inner">
          <h2>Ready to Do Business the Smart Way?</h2>
          <p>Join the frozen food industry's most trusted B2B network — whether you're buying or selling.</p>
          <div className="cta-band-buttons">
            <button className="btn-cyan" onClick={() => setBuyerModalOpen(true)}>Submit a Buying Request →</button>
            <button className="btn-ghost" onClick={() => setSellerModalOpen(true)}>Apply as a Supplier →</button>
          </div>
        </div>
      </section>



      {/* Scroll to Top Button */}
      <button className={`scroll-top ${scrollTopVisible ? 'visible' : ''}`} id="scrollTop" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll to top">↑</button>

      {/* Buyer Modal */}
      <div className={`modal-overlay ${buyerModalOpen ? 'active' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) setBuyerModalOpen(false); }}>
        <div className="modal" role="dialog">
          <div className="modal-header">
            <div>
              <div className="modal-badge modal-badge--buyer">Buyer Request</div>
              <h2 className="modal-title">Submit a Buying Request (RFQ)</h2>
              <p className="modal-subtitle">Our trade desk will match you with verified suppliers within 3-5 working days.</p>
            </div>
            <button className="modal-close" onClick={() => setBuyerModalOpen(false)} aria-label="Close">×</button>
          </div>
          <div className="modal-body">
            <div className="form-success" style={{ display: buyerSuccess ? 'block' : 'none' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5" style={{ width: 48, height: 48, margin: '0 auto 12px' }}><circle cx="12" cy="12" r="10"></circle><polyline points="8 12 11 15 16 9"></polyline></svg>
              <h3>Request Received!</h3>
              <p>Our trade desk is reviewing your request. We will match you with verified suppliers and contact you within <strong>3-5 working days</strong>.</p>
            </div>
            <form onSubmit={handleBuyerSubmit} style={{ display: buyerSuccess ? 'none' : 'block' }}>
              <div className="form-grid">
                <div className="form-group"><label className="form-label">Company Name <span>*</span></label><input className="form-input" type="text" name="company" value={buyerFormData.company} onChange={handleBuyerChange} required /></div>
                <div className="form-group"><label className="form-label">Contact Name <span>*</span></label><input className="form-input" type="text" name="contact" value={buyerFormData.contact} onChange={handleBuyerChange} required /></div>
                <div className="form-group"><label className="form-label">Phone Number <span>*</span></label><input className="form-input" type="tel" name="phone" value={buyerFormData.phone} onChange={handleBuyerChange} required /></div>
                <div className="form-group"><label className="form-label">Business Email <span>*</span></label><input className="form-input" type="email" name="email" value={buyerFormData.email} onChange={handleBuyerChange} required /></div>
                <div className="form-group"><label className="form-label">Country <span>*</span></label>
                  <select className="form-select" name="country" value={buyerFormData.country} onChange={handleBuyerChange} required>
                    <option value="">Select country…</option>
                    <option>United States</option><option>United Kingdom</option><option>Germany</option>
                    <option>France</option><option>Netherlands</option><option>Spain</option>
                    <option>Italy</option><option>Canada</option><option>Australia</option>
                    <option>Japan</option><option>South Korea</option><option>China</option>
                    <option>Brazil</option><option>Mexico</option><option>UAE</option>
                    <option>Saudi Arabia</option><option>Israel</option><option>Other</option>
                  </select>
                </div>
                <div className="form-group form-group--full"><label className="form-label">Product Needed — Variety / Specification <span>*</span></label><input className="form-input" type="text" name="product" value={buyerFormData.product} onChange={handleBuyerChange} required /></div>
                <div className="form-group"><label className="form-label">Quantity <span>*</span></label><input className="form-input" type="text" name="quantity" value={buyerFormData.quantity} onChange={handleBuyerChange} placeholder="e.g. 20 MT / 2 containers" required /></div>
                <div className="form-group"><label className="form-label">Target Price (per MT)</label><input className="form-input" type="text" name="price" value={buyerFormData.price} onChange={handleBuyerChange} placeholder="e.g. USD 3,500 / MT" /></div>
                <div className="form-group"><label className="form-label">Destination Port <span>*</span></label><input className="form-input" type="text" name="port" value={buyerFormData.port} onChange={handleBuyerChange} placeholder="e.g. Rotterdam, Haifa, New York" required /></div>
                <div className="form-group"><label className="form-label">Preferred Payment Terms</label><input className="form-input" type="text" name="payment" value={buyerFormData.payment} onChange={handleBuyerChange} placeholder="e.g. LC at sight, DP" /></div>
                <div className="form-group form-group--full"><label className="form-label">Additional Notes</label><textarea className="form-textarea" name="notes" value={buyerFormData.notes} onChange={handleBuyerChange} rows={3} placeholder="Certifications required, packaging specs, delivery timeline..."></textarea></div>
              </div>
              <div className="privacy-notice">
                <span className="privacy-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></span>
                <p className="privacy-text"><strong>Data Privacy Guarantee:</strong> Your information is used exclusively to match you with verified suppliers. We never sell or share your data without your explicit consent.</p>
              </div>
              <button type="submit" className="form-submit form-submit--buyer" disabled={buyerSubmitting}>
                <span className="spinner" style={{ display: buyerSubmitting ? 'inline-block' : 'none' }}></span>
                <span>{buyerSubmitting ? 'Sending...' : 'Send RFQ to Trade Desk →'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Seller Modal */}
      <div className={`modal-overlay ${sellerModalOpen ? 'active' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) setSellerModalOpen(false); }}>
        <div className="modal" role="dialog">
          <div className="modal-header">
            <div>
              <div className="modal-badge modal-badge--seller">Supplier Application</div>
              <h2 className="modal-title">Apply as a Verified Supplier</h2>
              <p className="modal-subtitle">Join our verified network and reach serious international buyers.</p>
            </div>
            <button className="modal-close" onClick={() => setSellerModalOpen(false)} aria-label="Close">×</button>
          </div>
          <div className="modal-body">
            <div className="form-success" style={{ display: sellerSuccess ? 'block' : 'none' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--blue-mid)" strokeWidth="2.5" style={{ width: 48, height: 48, margin: '0 auto 12px' }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              <h3>Application Submitted!</h3>
              <p>We will review your application and contact you within <strong>48 hours</strong> to finalize your Verified Supplier status.</p>
            </div>
            <form onSubmit={handleSellerSubmit} style={{ display: sellerSuccess ? 'none' : 'block' }}>
              <div className="form-grid">
                <div className="form-group"><label className="form-label">Company Name <span>*</span></label><input className="form-input" type="text" name="company" value={sellerFormData.company} onChange={handleSellerChange} required /></div>
                <div className="form-group"><label className="form-label">Contact Name <span>*</span></label><input className="form-input" type="text" name="contact" value={sellerFormData.contact} onChange={handleSellerChange} required /></div>
                <div className="form-group"><label className="form-label">Business Email <span>*</span></label><input className="form-input" type="email" name="email" value={sellerFormData.email} onChange={handleSellerChange} required /></div>
                <div className="form-group"><label className="form-label">Country of Origin <span>*</span></label>
                  <select className="form-select" name="country" value={sellerFormData.country} onChange={handleSellerChange} required>
                    <option value="">Select country…</option>
                    <option>United States</option><option>Brazil</option><option>Argentina</option>
                    <option>Poland</option><option>Netherlands</option><option>Germany</option>
                    <option>Ukraine</option><option>Thailand</option><option>Vietnam</option>
                    <option>India</option><option>China</option><option>Turkey</option>
                    <option>Chile</option><option>Australia</option><option>New Zealand</option>
                    <option>Israel</option><option>Other</option>
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Years of Export Experience <span>*</span></label>
                  <select className="form-select" name="years" value={sellerFormData.years} onChange={handleSellerChange} required>
                    <option value="">Select…</option>
                    <option>Less than 1 year</option><option>1–3 years</option><option>3–5 years</option><option>5–10 years</option><option>10+ years</option>
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Monthly Production Capacity <span>*</span></label><input className="form-input" type="text" name="capacity" value={sellerFormData.capacity} onChange={handleSellerChange} placeholder="e.g. 500 MT / month" required /></div>
                <div className="form-group form-group--full"><label className="form-label">Active Certifications (select all that apply)</label>
                  <div className="cert-grid">
                    {['BRC', 'IFS', 'HACCP', 'ISO 22000', 'Halal', 'Kosher', 'GlobalG.A.P.', 'FDA Registered'].map(cert => (
                      <div key={cert} className={`cert-option ${selectedCerts.includes(cert) ? 'selected' : ''}`} onClick={() => toggleCert(cert)}>
                        <input type="checkbox" value={cert} checked={selectedCerts.includes(cert)} readOnly />
                        <span className="cert-check">✓</span><span className="cert-label">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="form-group form-group--full"><label className="form-label">Willing to provide export proof (Bill of Lading) for verification? <span>*</span></label>
                  <div className="radio-group">
                    {['Yes — I can provide BoL', 'Not at this time', 'Open to discuss'].map(option => (
                      <div key={option} className={`radio-option ${selectedBol === option ? 'selected' : ''}`} onClick={() => setSelectedBol(option)}>
                        <input type="radio" name="bol" value={option} checked={selectedBol === option} readOnly />
                        <span className="radio-dot"></span><span className="radio-label">{option}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="form-group form-group--full"><label className="form-label">Additional Notes</label><textarea className="form-textarea" name="notes" value={sellerFormData.notes} onChange={handleSellerChange} rows={3} placeholder="Products, certifications, export capabilities…"></textarea></div>
              </div>
              <div className="privacy-notice">
                <span className="privacy-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></span>
                <p className="privacy-text"><strong>Data Privacy Guarantee:</strong> Your information is used exclusively to verify your supplier profile and match you with qualified buyers. We never sell or share your data without your explicit consent.</p>
              </div>
              <button type="submit" className="form-submit form-submit--seller" disabled={sellerSubmitting}>
                <span className="spinner" style={{ display: sellerSubmitting ? 'inline-block' : 'none' }}></span>
                <span>{sellerSubmitting ? 'Submitting...' : 'Submit Application →'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      <Script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
    </>
  );
};

export default FrozenB2BHomePage;