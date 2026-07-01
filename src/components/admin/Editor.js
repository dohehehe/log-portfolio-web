"use client";

import { useEffect, forwardRef, useImperativeHandle, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { useImageUpload } from '@/hooks/useImageUpload';
import { normalizeEditorData } from '@/lib/editorjs/normalizeBlocks';

const EditorWrapper = styled.div`
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  background: white;
  margin-bottom: 20px;
  font-size: 1rem;
  line-height: 1.65;
  font-weight: 500;

  & .image-tool {
    width: 40% !important;
  }

  & .image-tool__caption{
    position: static !important;
  }

  & b{
    font-family: var(--font-eulyoo-font-bold);
  }


  & i {
    position: relative;
    display: inline-block;
    // text-decoration: underline dotted 2px black;
    text-decoration-style: dotted;
    text-decoration-color: black;
    text-decoration-thickness: 1.5px;
    text-decoration-line: underline;
    text-underline-position: under;
    text-underline-offset: 2px;
    line-height: 2.1;
    font-style: normal;
  }

  & a{
    color:rgb(43, 143, 249);
    // text-decoration: underline dotted 2px black;
    // text-underline-position: under;
    // text-underline-offset: 2px;
    // line-height: 2.1;
    font-weight: 700;
    cursor: pointer;
    text-decoration: none;
  }
`;

const Editor = forwardRef(({ data }, ref) => {
  const editorInstanceRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  const { uploadImageToServer } = useImageUpload({
    maxSizeInMB: 0.5,
  });

  useImperativeHandle(ref, () => ({
    save: async () => {
      if (editorInstanceRef.current) {
        return await editorInstanceRef.current.save();
      }
      throw new Error('Editor is not ready');
    },
    isReady: () => {
      return editorInstanceRef.current !== null;
    }
  }));

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || typeof window === 'undefined') return;

    let editor = null;

    const initEditor = async () => {
      try {
        // DOM 요소가 존재하는지 확인
        const holder = document.getElementById('editorjs');
        if (!holder) {
          console.error('Editor holder not found');
          return;
        }

        const [{ default: EditorJS }, { default: Embed }, { default: ImageTool }] = await Promise.all([
          import('@editorjs/editorjs'),
          import('@editorjs/embed'),
          import('@editorjs/image')
        ]);

        editor = new EditorJS({
          holder: 'editorjs',
          placeholder: '내용을 입력하세요...',
          tools: {
            embed: {
              class: Embed,
              inlineToolbar: ['link', 'bold', 'italic'],
              config: {
                services: {
                  youtube: true,
                },
              },
            },
            image: {
              class: ImageTool,
              config: {
                captionPlaceholder: '이미지 설명을 입력하세요',
                buttonContent: '이미지 선택',
                features: {
                  border: false,
                  caption: true,
                  background: false
                },
                uploader: {
                  uploadByFile: async (file) => {
                    try {
                      const result = await uploadImageToServer(file);
                      if (result?.success && result?.file?.url) {
                        return {
                          success: 1,
                          file: { url: result.file.url }
                        };
                      }
                      return { success: 0, error: result?.error || '업로드 실패' };
                    } catch (error) {
                      console.error('Editor 이미지 업로드 에러:', error);
                      return { success: 0, error: error.message };
                    }
                  }
                }
              }
            },
          },
          inlineToolbar: ['link', 'bold', 'italic'],
          data: normalizeEditorData(data),
        });

        await editor.isReady;
        editorInstanceRef.current = editor;
      } catch (error) {
        console.error('Editor initialization failed:', error);
      }
    };

    // 약간의 지연을 두고 초기화
    const timer = setTimeout(initEditor, 100);

    return () => {
      clearTimeout(timer);
      if (editorInstanceRef.current && typeof editorInstanceRef.current.destroy === 'function') {
        try {
          editorInstanceRef.current.destroy();
        } catch (error) {
          console.warn('Editor destroy failed:', error);
        }
        editorInstanceRef.current = null;
      }
    };
  }, [isMounted, data]);

  if (!isMounted) {
    return (
      <EditorWrapper>
        <div
          style={{
            minHeight: '300px',
            padding: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666'
          }}
        >
          에디터를 로딩 중...
        </div>
      </EditorWrapper>
    );
  }

  return (
    <EditorWrapper>
      <div
        id="editorjs"
        style={{
          minHeight: '300px',
          padding: '20px'
        }}
      />
    </EditorWrapper>
  );
});

Editor.displayName = 'Editor';

export default Editor;
