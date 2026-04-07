import React from 'react';
import { ScrollText, Scale, FileCheck, ShieldAlert, Gavel } from 'lucide-react';

const Terms: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-primary py-12 px-6 text-center text-white">
            <h1 className="text-3xl font-serif font-bold mb-4">Terms and Conditions</h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Please read these terms and conditions carefully before using our website operated by Paleev Creations.
            </p>
          </div>

          <div className="p-8 space-y-10">
            {/* Intro Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 p-6 rounded-xl flex items-start gap-4">
                <ScrollText className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">Agreement</h3>
                  <p className="text-sm text-gray-600">By accessing this website, you agree to be bound by these Terms and Conditions and all applicable laws.</p>
                </div>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl flex items-start gap-4">
                <Scale className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">Updates</h3>
                  <p className="text-sm text-gray-600">We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting.</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-accent" />
                  1. Conditions of Use
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  By using this website, you certify that you have read and reviewed this Agreement and that you agree to comply with its terms. If you do not want to be bound by the terms of this Agreement, you are advised to leave the website accordingly. Paleev Creations only grants use and access to this website, its products, and its services to those who have accepted its terms.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-accent" />
                  2. User Account & Privacy
                </h2>
                <p className="text-gray-600 leading-relaxed mb-3">
                  As a user of this website, you may be asked to register with us and provide private information. You are responsible for ensuring the accuracy of this information, and you are responsible for maintaining the safety and security of your identifying information.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  You are also responsible for all activities that occur under your account or password. If you think there are any possible issues regarding the security of your account on the website, inform us immediately so we may address them accordingly.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-accent" />
                  3. Applicable Law
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  By visiting this website, you agree that the laws of India, without regard to principles of conflict laws, will govern these terms and conditions, or any dispute of any sort that might come between Paleev Creations and you, or its business partners and associates.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Gavel className="w-5 h-5 text-accent" />
                  4. Indemnification
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  You agree to indemnify Paleev Creations and its affiliates and hold Paleev Creations harmless against legal claims and demands that may arise from your use or misuse of our services. We reserve the right to select our own legal counsel.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <ScrollText className="w-5 h-5 text-accent" />
                  5. Limitation on Liability
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Paleev Creations is not liable for any damages that may occur to you as a result of your misuse of our website. Paleev Creations reserves the right to edit, modify, and change this Agreement at any time. We shall let our users know of these changes through electronic mail. This Agreement is an understanding between Paleev Creations and the user, and this supersedes and replaces all prior agreements regarding the use of this website.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;