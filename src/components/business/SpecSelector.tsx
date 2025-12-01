import type { FunctionComponent } from 'preact';
import { useState } from 'preact/hooks';
import type { ProductSpec, SpecOption } from '../../types';

interface SpecSelectorProps {
  specs: ProductSpec[];
  onSpecChange?: (selectedSpecs: Record<string, string>) => void;
}

const SpecSelector: FunctionComponent<SpecSelectorProps> = ({ 
  specs, 
  onSpecChange 
}) => {
  const [selectedSpecs, setSelectedSpecs] = useState<Record<string, string>>({});

  const handleSpecOptionChange = (specId: string, optionId: string) => {
    const newSelectedSpecs = {
      ...selectedSpecs,
      [specId]: optionId
    };
    
    setSelectedSpecs(newSelectedSpecs);
    
    if (onSpecChange) {
      onSpecChange(newSelectedSpecs);
    }
  };

  return (
    <div className="space-y-4">
      {specs.map((spec) => (
        <div key={spec.id} className="space-y-2">
          <h4 className="font-medium text-gray-800">{spec.name}</h4>
          <div className="flex flex-wrap gap-2">
            {spec.options.map((option: SpecOption) => (
              <button
                key={option.id}
                onClick={() => handleSpecOptionChange(spec.id, option.id)}
                className={`px-4 py-2 border rounded-md transition-colors ${
                  selectedSpecs[spec.id] === option.id
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SpecSelector;