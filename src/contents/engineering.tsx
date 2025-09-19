import React, { useState } from 'react';
import EngineeringDocumentation from '../components/engineering/EngineeringDocumentation';

export function Engineering() {
  const [activeTab, setActiveTab] = useState<'overview' | 'documentation'>('overview');

  return (
    <div className="max-w-6xl mx-auto mt-24 mb-20">
      <h1 className="font-Poppins mb-6 text-center text-4xl font-bold text-primary">Engineering</h1>
      
      {/* Navigation Tabs */}
      <div className="mb-8">
        <div className="flex justify-center">
          <div className="bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'overview'
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('documentation')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'documentation'
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Engineering Documentation
            </button>
          </div>
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'overview' && (
        <>
          <div className="row mt-4">
            <div className="col">
              <div className="bd-callout bd-callout-info">
                <h4>Silver Medal Criterion #1</h4>
                <p>
                  Demonstrate engineering success in a technical aspect of your project by going through
                  at least one iteration of the engineering design cycle.
                </p>
                <hr />
                <p>
                  Visit the <a href="https://competition.igem.org/judging/medals">Medals page</a> for
                  more information.
                </p>
              </div>
            </div>
          </div>

          <div className="row mt-4">
            <div className="col">
              <h2>Tips for Success</h2>
              <hr />
              <p>
                Engineering success can be achieved by documenting your effort to follow the engineering
                design cycle: Design → Build → Test → Learn
              </p>
              <p>
                We invite you to think about ways to tackle and solve one or more of your project's
                problems and use synthetic biology tools and/or experimental techniques to generate
                expected results.
              </p>
              <p>
                When you have completed the cycle once, think about and document what changes in design
                you would make for the next iteration(s) of the cycle.
              </p>
              <p>
                For example, you can design and build a new Part, measure its performance, document
                whether it worked or not, and propose how the results would inform the next design or
                steps (documentation must be on the Part's Pages on the Registry).
              </p>
              <p>
                Visit the{" "}
                <a href="https://technology.igem.org/engineering" target="_blank">
                  Engineering pages
                </a>{" "}
                for additional guidance on engineering success.
              </p>
            </div>
          </div>
        </>
      )}

      {activeTab === 'documentation' && <EngineeringDocumentation />}
    </div>
  );
}
