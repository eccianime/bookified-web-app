'use client';

import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Upload, Image, X } from 'lucide-react';

// Voice options with descriptions
const voiceOptions = [
  {
    id: 'dave',
    name: 'Dave',
    description: 'Deep and professional',
    gender: 'male',
  },
  {
    id: 'daniel',
    name: 'Daniel',
    description: 'Warm and friendly',
    gender: 'male',
  },
  {
    id: 'chris',
    name: 'Chris',
    description: 'Clear and articulate',
    gender: 'male',
  },
  {
    id: 'rachel',
    name: 'Rachel',
    description: 'Elegant and smooth',
    gender: 'female',
  },
  {
    id: 'sarah',
    name: 'Sarah',
    description: 'Natural and engaging',
    gender: 'female',
  },
];

// Form validation schema
const formSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  author: z.string().min(1, 'Author name is required'),
  voice: z.string().min(1, 'Please select a voice'),
});

type FormValues = z.infer<typeof formSchema>;

interface LoadingOverlayProps {
  readonly isVisible: boolean;
}

function LoadingOverlay({ isVisible }: LoadingOverlayProps) {
  if (!isVisible) return null;

  return (
    <div className='loading-wrapper'>
      <div className='loading-shadow-wrapper bg-white'>
        <div className='loading-shadow'>
          <div className='loading-animation'>
            <div className='w-12 h-12 border-4 border-[#663820] border-t-transparent rounded-full'></div>
          </div>
          <div className='loading-title'>Processing Your Book</div>
          <div className='loading-progress'>
            <div className='loading-progress-item'>
              <div className='loading-progress-status'></div>
              <span>Uploading files...</span>
            </div>
            <div className='loading-progress-item'>
              <div className='loading-progress-status'></div>
              <span>Processing content...</span>
            </div>
            <div className='loading-progress-item'>
              <div className='loading-progress-status'></div>
              <span>Generating audio...</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface FileUploadProps {
  readonly file: File | null;
  readonly onFileChange: (file: File | null) => void;
  readonly accept: string;
  readonly icon: React.ReactNode;
  readonly title: string;
  readonly hint: string;
  readonly maxSize?: string;
}

function FileUpload({
  file,
  onFileChange,
  accept,
  icon,
  title,
  hint,
  maxSize,
}: FileUploadProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    onFileChange(selectedFile);
  };

  const handleRemove = () => {
    onFileChange(null);
  };

  return (
    <div className='relative'>
      <input
        type='file'
        accept={accept}
        onChange={handleFileChange}
        className='hidden'
        id={`file-upload-${title}`}
      />
      <label
        htmlFor={`file-upload-${title}`}
        className={`upload-dropzone ${file ? 'upload-dropzone-uploaded' : ''} border-2 border-dashed border-gray-300`}
      >
        {file ? (
          <div className='flex items-center justify-between w-full px-4'>
            <div className='flex items-center gap-3'>
              {icon}
              <div>
                <div className='upload-dropzone-text'>{file.name}</div>
                <div className='upload-dropzone-hint'>{maxSize}</div>
              </div>
            </div>
            <button
              type='button'
              onClick={(e) => {
                e.preventDefault();
                handleRemove();
              }}
              className='upload-dropzone-remove'
            >
              <X className='w-5 h-5' />
            </button>
          </div>
        ) : (
          <div className='file-upload-shadow'>
            <div className='upload-dropzone-icon'>{icon}</div>
            <div className='upload-dropzone-text'>{title}</div>
            <div className='upload-dropzone-hint'>{hint}</div>
          </div>
        )}
      </label>
    </div>
  );
}

interface VoiceSelectorProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
}

function VoiceSelector({ value, onChange }: VoiceSelectorProps) {
  const maleVoices = voiceOptions.filter((voice) => voice.gender === 'male');
  const femaleVoices = voiceOptions.filter(
    (voice) => voice.gender === 'female',
  );

  return (
    <div className='space-y-6'>
      <div>
        <h3 className='form-label mb-4'>Choose Assistant Voice</h3>

        <div className='space-y-4'>
          <div>
            <h4 className='text-base font-medium text-[#212a3b] mb-3'>
              Male Voices
            </h4>
            <div className='voice-selector-options'>
              {maleVoices.map((voice) => (
                <div
                  key={voice.id}
                  onClick={() => onChange(voice.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onChange(voice.id);
                    }
                  }}
                  role='radio'
                  aria-checked={value === voice.id}
                  tabIndex={0}
                  className={`voice-selector-option ${
                    value === voice.id
                      ? 'voice-selector-option-selected'
                      : 'voice-selector-option-default'
                  }`}
                >
                  <div className='text-center'>
                    <div className='font-medium text-base'>{voice.name}</div>
                    <div className='text-sm text-gray-600 mt-1'>
                      {voice.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className='text-base font-medium text-[#212a3b] mb-3'>
              Female Voices
            </h4>
            <div className='voice-selector-options'>
              {femaleVoices.map((voice) => (
                <div
                  key={voice.id}
                  onClick={() => onChange(voice.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onChange(voice.id);
                    }
                  }}
                  role='radio'
                  aria-checked={value === voice.id}
                  tabIndex={0}
                  className={`voice-selector-option ${
                    value === voice.id
                      ? 'voice-selector-option-selected'
                      : 'voice-selector-option-default'
                  }`}
                >
                  <div className='text-center'>
                    <div className='font-medium text-base'>{voice.name}</div>
                    <div className='text-sm text-gray-600 mt-1'>
                      {voice.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UploadForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [coverImage, setCoverImage] = useState<File | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      author: '',
      voice: '',
    },
  });

  const onSubmit = useCallback(
    async (values: FormValues) => {
      // Validate PDF file
      if (!pdfFile) {
        form.setError('root', { message: 'Please upload a PDF file' });
        return;
      }

      if (pdfFile.type !== 'application/pdf') {
        form.setError('root', { message: 'Please upload a PDF file' });
        return;
      }

      if (pdfFile.size > 50 * 1024 * 1024) {
        form.setError('root', { message: 'PDF file must be less than 50MB' });
        return;
      }

      // Combine form values with file states
      const submissionData = {
        ...values,
        pdfFile,
        coverImage,
      };

      setIsLoading(true);

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 3000));
        console.log('Form submitted:', submissionData);
        // Handle successful submission here
      } catch (error) {
        console.error('Submission error:', error);
      } finally {
        setIsLoading(false);
      }
    },
    [pdfFile, coverImage, form],
  );

  return (
    <>
      <div className='new-book-wrapper'>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
            {form.formState.errors.root && (
              <div className='error-banner'>
                <div className='error-banner-content'>
                  <span className='error-banner-icon'>⚠️</span>
                  <span>{form.formState.errors.root.message}</span>
                </div>
              </div>
            )}
            {/* PDF File Upload */}
            <div>
              <FileUpload
                file={pdfFile}
                onFileChange={setPdfFile}
                accept='.pdf'
                icon={<Upload className='w-12 h-12' />}
                title='Click to upload PDF'
                hint='PDF file (max 50MB)'
                maxSize='PDF file (max 50MB)'
              />
            </div>

            {/* Cover Image Upload */}
            <div>
              <FileUpload
                file={coverImage}
                onFileChange={setCoverImage}
                accept='image/*'
                icon={<Image className='w-12 h-12' />}
                title='Click to upload cover image'
                hint='Leave empty to auto-generate from PDF'
                maxSize='Image file (optional)'
              />
            </div>

            {/* Title Input */}
            <FormField
              control={form.control}
              name='title'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='form-label'>Title</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='ex: Rich Dad Poor Dad'
                      className='form-input'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Author Input */}
            <FormField
              control={form.control}
              name='author'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='form-label'>Author Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='ex: Robert Kiyosaki'
                      className='form-input'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Voice Selector */}
            <FormField
              control={form.control}
              name='voice'
              render={({ field }) => (
                <FormItem>
                  <VoiceSelector
                    value={field.value}
                    onChange={field.onChange}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Submit Button */}
            <Button
              type='submit'
              className='form-btn'
              disabled={isLoading || !pdfFile}
            >
              Begin Synthesis
            </Button>
          </form>
        </Form>
      </div>

      <LoadingOverlay isVisible={isLoading} />
    </>
  );
}
