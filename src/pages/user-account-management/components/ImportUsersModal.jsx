import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const ImportUsersModal = ({ isOpen, onClose, onImport }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [importResults, setImportResults] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      setFile(e?.dataTransfer?.files?.[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e?.target?.files && e?.target?.files?.[0]) {
      setFile(e?.target?.files?.[0]);
    }
  };

  const handleImport = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    
    // Mock processing delay
    setTimeout(() => {
      const mockResults = {
        total: 25,
        successful: 22,
        failed: 3,
        errors: [
          { row: 5, error: 'Invalid email format: john.doe@invalid' },
          { row: 12, error: 'Duplicate email: existing.user@company.com' },
          { row: 18, error: 'Missing required field: department' }
        ]
      };
      
      setImportResults(mockResults);
      setIsProcessing(false);
      
      if (mockResults?.successful > 0) {
        onImport(mockResults);
      }
    }, 2000);
  };

  const downloadTemplate = () => {
    const csvContent = `name,email,department,role,bookingQuota
John Doe,john.doe@company.com,engineering,employee,20
Jane Smith,jane.smith@company.com,marketing,manager,30
Bob Johnson,bob.johnson@company.com,sales,employee,15`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'user_import_template.csv';
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  const resetModal = () => {
    setFile(null);
    setImportResults(null);
    setIsProcessing(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-150 bg-background/80 flex items-center justify-center p-4">
      <div className="bg-card brutalist-border border-border w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="font-heading font-700 text-xl text-card-foreground">
            BULK USER IMPORT
          </h2>
          <Button variant="ghost" onClick={handleClose} iconName="X" iconSize={20} />
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {!importResults ? (
            <>
              {/* Instructions */}
              <div className="bg-muted p-4 brutalist-border border-border">
                <h3 className="font-heading font-700 text-card-foreground mb-2">
                  IMPORT INSTRUCTIONS
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1 font-mono">
                  <li>• CSV FORMAT REQUIRED</li>
                  <li>• MAXIMUM 1000 USERS PER IMPORT</li>
                  <li>• REQUIRED FIELDS: name, email, department, role</li>
                  <li>• OPTIONAL FIELDS: bookingQuota (defaults to 20)</li>
                  <li>• DUPLICATE EMAILS WILL BE REJECTED</li>
                </ul>
              </div>

              {/* Template Download */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono text-muted-foreground">
                  DOWNLOAD TEMPLATE TO GET STARTED
                </span>
                <Button
                  variant="outline"
                  onClick={downloadTemplate}
                  iconName="Download"
                  iconSize={14}
                >
                  Download Template
                </Button>
              </div>

              {/* File Upload Area */}
              <div
                className={`border-2 border-dashed p-8 text-center brutalist-transition ${
                  dragActive 
                    ? 'border-primary bg-primary/5' :'border-border hover:border-muted'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {file ? (
                  <div className="space-y-4">
                    <Icon name="FileText" size={48} className="mx-auto text-success" />
                    <div>
                      <div className="font-medium text-card-foreground">{file?.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {(file?.size / 1024)?.toFixed(1)} KB
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setFile(null)}
                      iconName="X"
                      iconSize={14}
                    >
                      Remove File
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Icon name="Upload" size={48} className="mx-auto text-muted-foreground" />
                    <div>
                      <div className="font-medium text-card-foreground mb-2">
                        DRAG & DROP CSV FILE HERE
                      </div>
                      <div className="text-sm text-muted-foreground mb-4">
                        OR CLICK TO SELECT FILE
                      </div>
                      <input
                        type="file"
                        accept=".csv"
                        onChange={handleFileSelect}
                        className="hidden"
                        id="file-upload"
                      />
                      <label htmlFor="file-upload">
                        <Button variant="outline" as="span" iconName="FolderOpen" iconSize={14}>
                          Select File
                        </Button>
                      </label>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            /* Import Results */
            (<div className="space-y-4">
              <div className="bg-muted p-4 brutalist-border border-border">
                <h3 className="font-heading font-700 text-card-foreground mb-4">
                  IMPORT RESULTS
                </h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-heading font-700 text-card-foreground">
                      {importResults?.total}
                    </div>
                    <div className="text-sm font-mono text-muted-foreground">TOTAL</div>
                  </div>
                  <div>
                    <div className="text-2xl font-heading font-700 text-success">
                      {importResults?.successful}
                    </div>
                    <div className="text-sm font-mono text-muted-foreground">SUCCESS</div>
                  </div>
                  <div>
                    <div className="text-2xl font-heading font-700 text-destructive">
                      {importResults?.failed}
                    </div>
                    <div className="text-sm font-mono text-muted-foreground">FAILED</div>
                  </div>
                </div>
              </div>
              {importResults?.errors?.length > 0 && (
                <div className="bg-destructive/10 p-4 brutalist-border border-destructive">
                  <h4 className="font-heading font-700 text-destructive mb-2">
                    IMPORT ERRORS
                  </h4>
                  <div className="space-y-2">
                    {importResults?.errors?.map((error, index) => (
                      <div key={index} className="text-sm font-mono">
                        <span className="text-destructive">ROW {error?.row}:</span>
                        <span className="text-muted-foreground ml-2">{error?.error}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>)
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="text-sm font-mono text-muted-foreground">
            {importResults ? 'IMPORT COMPLETED' : file ? 'FILE READY FOR IMPORT' : 'NO FILE SELECTED'}
          </div>
          <div className="flex space-x-2">
            {importResults ? (
              <>
                <Button variant="outline" onClick={resetModal} iconName="RotateCcw" iconSize={14}>
                  Import Another
                </Button>
                <Button variant="default" onClick={handleClose} iconName="Check" iconSize={14}>
                  Done
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={handleClose}>
                  Cancel
                </Button>
                <Button
                  variant="default"
                  onClick={handleImport}
                  disabled={!file || isProcessing}
                  loading={isProcessing}
                  iconName="Upload"
                  iconSize={14}
                >
                  {isProcessing ? 'Processing...' : 'Import Users'}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImportUsersModal;