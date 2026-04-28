import { useState, useCallback } from 'react'
import { Upload, File, X, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import Card from '../common/Card'
import Button from '../common/Button'

const assignments = [
  {
    id: 1,
    title: 'Research Paper: AI Ethics',
    course: 'AI Fundamentals',
    dueDate: '2024-03-15',
    status: 'pending',
    type: 'essay',
    maxFileSize: '10MB',
    allowedFormats: ['.pdf', '.docx'],
  },
  {
    id: 2,
    title: 'Blockchain Analysis Report',
    course: 'Web3 Development',
    dueDate: '2024-03-20',
    status: 'submitted',
    type: 'pdf',
    maxFileSize: '5MB',
    allowedFormats: ['.pdf'],
  },
]

export default function SubmissionPortal() {
  const [files, setFiles] = useState({})
  const [uploading, setUploading] = useState(false)

  const onDrop = useCallback((acceptedFiles, assignmentId) => {
    setFiles(prev => ({
      ...prev,
      [assignmentId]: acceptedFiles[0]
    }))
  }, [])

  const removeFile = (assignmentId) => {
    setFiles(prev => {
      const newFiles = { ...prev }
      delete newFiles[assignmentId]
      return newFiles
    })
  }

  const submitAssignment = (assignmentId) => {
    setUploading(true)
    setTimeout(() => {
      setUploading(false)
      alert('Assignment submitted successfully!')
      removeFile(assignmentId)
    }, 1500)
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-white">Assignments</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {assignments.map((assignment) => {
          const file = files[assignment.id]
          const isOverdue = new Date(assignment.dueDate) < new Date()
          
          return (
            <Card key={assignment.id}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-white">{assignment.title}</h3>
                  <p className="text-sm text-slate-400">{assignment.course}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full border ${
                  assignment.status === 'submitted' 
                    ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                    : isOverdue
                    ? 'bg-red-500/10 text-red-400 border-red-500/20'
                    : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                }`}>
                  {assignment.status === 'submitted' ? 'Submitted' : isOverdue ? 'Overdue' : 'Pending'}
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Due: {assignment.dueDate}
                </div>
                <div className="flex items-center gap-1">
                  <File className="w-3 h-3" />
                  Max: {assignment.maxFileSize}
                </div>
              </div>

              {assignment.status !== 'submitted' && (
                <>
                  {/* Dropzone */}
                  {!file ? (
                    <Dropzone 
                      assignmentId={assignment.id} 
                      onDrop={onDrop} 
                      allowedFormats={assignment.allowedFormats}
                    />
                  ) : (
                    <div className="flex items-center justify-between p-3 bg-eduverse-dark border border-eduverse-border rounded-lg">
                      <div className="flex items-center gap-2">
                        <File className="w-4 h-4 text-eduverse-primary" />
                        <div>
                          <p className="text-sm text-white">{file.name}</p>
                          <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                      <button onClick={() => removeFile(assignment.id)} className="p-1 hover:bg-eduverse-surface rounded transition-colors">
                        <X className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                  )}

                  {file && (
                    <Button 
                      variant="primary" 
                      className="w-full mt-3" 
                      onClick={() => submitAssignment(assignment.id)}
                      disabled={uploading}
                      icon={Upload}
                    >
                      {uploading ? 'Uploading...' : 'Submit Assignment'}
                    </Button>
                  )}
                </>
              )}

              {assignment.status === 'submitted' && (
                <div className="flex items-center gap-2 p-3 bg-green-500/5 border border-green-500/20 rounded-lg">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-green-400">Submitted on 2024-03-10</span>
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}

function Dropzone({ assignmentId, onDrop, allowedFormats }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (files) => onDrop(files, assignmentId),
    accept: allowedFormats.reduce((acc, fmt) => ({ ...acc, [fmt]: [] }), {}),
    maxFiles: 1,
  })

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
        isDragActive 
          ? 'border-eduverse-primary bg-eduverse-primary/5' 
          : 'border-eduverse-border hover:border-eduverse-primary/50'
      }`}
    >
      <input {...getInputProps()} />
      <Upload className="w-8 h-8 text-slate-500 mx-auto mb-2" />
      <p className="text-sm text-slate-400">
        {isDragActive ? 'Drop the file here...' : 'Drag & drop or click to upload'}
      </p>
      <p className="text-xs text-slate-600 mt-1">
        Allowed: {allowedFormats.join(', ')}
      </p>
    </div>
  )
}

