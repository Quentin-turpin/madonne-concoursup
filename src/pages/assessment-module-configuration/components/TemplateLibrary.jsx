import React, { useState } from 'react';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Icon from 'components/AppIcon';

const TemplateLibrary = ({ templates, onApplyTemplate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Templates' },
    { id: 'police', label: 'Police' },
    { id: 'ems', label: 'EMS' },
    { id: 'fire', label: 'Fire Department' },
    { id: 'civilian', label: 'Civilian' },
    { id: 'general', label: 'General' }
  ];

  const defaultTemplates = [
    {
      id: 'police-basic',
      name: 'Police Basic Assessment',
      description: 'Standard police knowledge assessment with law enforcement procedures',
      category: 'police',
      moduleType: 'qcm',
      difficulty: 'medium',
      questions: 25,
      timeLimit: 45,
      configuration: {
        questions: [
          {
            id: 1,
            question: 'What is the primary role of a police officer?',
            options: ['Enforce laws', 'Make arrests', 'Protect and serve', 'Issue tickets'],
            correctAnswer: 2,
            difficulty: 'easy',
            points: 1
          }
        ],
        timeLimit: 45,
        passingScore: 75,
        randomizeQuestions: true,
        randomizeOptions: false,
        allowReview: true,
        showResults: false
      }
    },
    {
      id: 'ems-practical',
      name: 'EMS Practical Evaluation',
      description: 'Hands-on medical emergency response assessment',
      category: 'ems',
      moduleType: 'openEnded',
      difficulty: 'hard',
      questions: 8,
      timeLimit: 120,
      configuration: {
        questions: [
          {
            id: 1,
            question: 'Describe the proper procedure for responding to a cardiac arrest emergency.',
            description: 'Include all steps from arrival to hospital handoff',
            wordLimit: 800,
            timeLimit: 20,
            points: 15,
            allowFileUpload: false
          }
        ],
        timeLimit: 120,
        wordLimit: 800,
        allowFileUpload: true,
        rubric: {
          criteria: [
            {
              id: 1,
              name: 'Medical Knowledge',
              description: 'Accuracy of medical procedures and protocols',
              maxPoints: 20,
              levels: [
                { name: 'Excellent', points: 20, description: 'Perfect knowledge' },
                { name: 'Good', points: 15, description: 'Good knowledge' },
                { name: 'Satisfactory', points: 10, description: 'Basic knowledge' },
                { name: 'Needs Improvement', points: 5, description: 'Insufficient knowledge' }
              ]
            }
          ]
        }
      }
    },
    {
      id: 'fire-rescue',
      name: 'Fire Rescue Training',
      description: 'Fire safety and rescue procedures assessment',
      category: 'fire',
      moduleType: 'qcm',
      difficulty: 'medium',
      questions: 30,
      timeLimit: 60,
      configuration: {
        questions: [
          {
            id: 1,
            question: 'What is the correct order of fire safety priorities?',
            options: ['Property, Life, Environment', 'Life, Property, Environment', 'Environment, Life, Property', 'Life, Environment, Property'],
            correctAnswer: 1,
            difficulty: 'medium',
            points: 2
          }
        ],
        timeLimit: 60,
        passingScore: 80,
        randomizeQuestions: true,
        randomizeOptions: true,
        allowReview: false,
        showResults: true
      }
    },
    {
      id: 'civilian-rights',
      name: 'Civilian Rights & Responsibilities',
      description: 'Basic knowledge of civilian rights and civic duties',
      category: 'civilian',
      moduleType: 'qcm',
      difficulty: 'easy',
      questions: 20,
      timeLimit: 30,
      configuration: {
        questions: [
          {
            id: 1,
            question: 'Which of the following is a fundamental right?',
            options: ['Freedom of speech', 'Free internet', 'Free transportation', 'Free food'],
            correctAnswer: 0,
            difficulty: 'easy',
            points: 1
          }
        ],
        timeLimit: 30,
        passingScore: 60,
        randomizeQuestions: false,
        randomizeOptions: false,
        allowReview: true,
        showResults: true
      }
    },
    {
      id: 'general-knowledge',
      name: 'General Knowledge Assessment',
      description: 'Comprehensive general knowledge evaluation',
      category: 'general',
      moduleType: 'qcm',
      difficulty: 'medium',
      questions: 40,
      timeLimit: 60,
      configuration: {
        questions: [
          {
            id: 1,
            question: 'What is the capital of France?',
            options: ['London', 'Berlin', 'Paris', 'Madrid'],
            correctAnswer: 2,
            difficulty: 'easy',
            points: 1
          }
        ],
        timeLimit: 60,
        passingScore: 70,
        randomizeQuestions: true,
        randomizeOptions: true,
        allowReview: true,
        showResults: false
      }
    }
  ];

  const allTemplates = [...defaultTemplates, ...templates];

  const filteredTemplates = allTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'text-success bg-success-50';
      case 'medium':
        return 'text-warning bg-warning-50';
      case 'hard':
        return 'text-error bg-error-50';
      default:
        return 'text-text-secondary bg-secondary-50';
    }
  };

  const getModuleTypeIcon = (moduleType) => {
    switch (moduleType) {
      case 'qcm':
        return 'CheckSquare';
      case 'openEnded':
        return 'FileText';
      case 'practical':
        return 'Tool';
      default:
        return 'HelpCircle';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-text-primary">Template Library</h3>
        <span className="text-sm text-text-secondary">
          {filteredTemplates.length} templates available
        </span>
      </div>

      {/* Search and Filter */}
      <div className="space-y-4">
        <div>
          <Input
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-1 rounded-full text-sm transition-colors duration-200 ${
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary-100 text-text-secondary hover:bg-secondary-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="text-center py-8 text-text-secondary">
          <Icon name="Search" size={48} className="mx-auto mb-4 opacity-50" />
          <p>No templates found</p>
          <p className="text-sm">Try adjusting your search or category filter</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredTemplates.map(template => (
            <div key={template.id} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name={getModuleTypeIcon(template.moduleType)} size={16} className="text-primary" />
                    <h4 className="font-medium text-text-primary">{template.name}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(template.difficulty)}`}>
                      {template.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mb-3">{template.description}</p>
                  
                  <div className="flex items-center space-x-4 text-sm text-text-secondary">
                    <span className="flex items-center space-x-1">
                      <Icon name="HelpCircle" size={14} />
                      <span>{template.questions} questions</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} />
                      <span>{template.timeLimit} min</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="Tag" size={14} />
                      <span className="capitalize">{template.category}</span>
                    </span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onApplyTemplate(template)}
                  iconName="Download"
                  iconSize={14}
                >
                  Apply
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Template Actions */}
      <div className="bg-secondary-50 rounded-lg p-4">
        <h4 className="font-medium text-text-primary mb-2">Need a Custom Template?</h4>
        <p className="text-sm text-text-secondary mb-3">
          Cannot find a template that matches your needs? Create a custom assessment from scratch or request a new template.
        </p>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            iconName="Plus"
            iconSize={14}
          >
            Create Custom
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="MessageCircle"
            iconSize={14}
          >
            Request Template
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TemplateLibrary;