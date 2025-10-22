// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { isEqual } from 'lodash';
import { CombinedState } from 'reducers';

import Form from 'antd/lib/form';
import Card from 'antd/lib/card';
import { Col, Row } from 'antd/lib/grid';
import Input from 'antd/lib/input';
import Button from 'antd/lib/button';

import { updateUserAsync } from 'actions/auth-actions';

interface ProfileFormValues {
    username?: string;
    email?: string;
    firstName?: string;
    lastName?: string;
}

function ProfileContent(): JSX.Element {
    const user = useSelector((state: CombinedState) => state.auth.user);
    const dispatch = useDispatch();
    const [form] = Form.useForm();

    const initialValues: ProfileFormValues = {
        username: user?.username,
        email: user?.email,
        firstName: user?.firstName,
        lastName: user?.lastName,
    };

    useEffect(() => {
        form.setFieldsValue(initialValues);
    }, [user, form]);

    const onFinish = async (values: ProfileFormValues): Promise<void> => {
        const currentEditableValues = {
            firstName: values.firstName,
            lastName: values.lastName,
        };
        const initialEditableValues = {
            firstName: initialValues.firstName,
            lastName: initialValues.lastName,
        };
        const hasFormChanges = !isEqual(currentEditableValues, initialEditableValues);
        if (user && hasFormChanges) {
            await dispatch(updateUserAsync(user, {
                firstName: values.firstName,
                lastName: values.lastName,
            }));
        }
    };

    return (
        <div className='cvat-profile-content'>
            <Card title='个人信息' className='cvat-profile-info-card'>
                <Form
                    form={form}
                    layout='vertical'
                    onFinish={onFinish}
                    initialValues={initialValues}
                >
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label='名'
                                name='firstName'
                                rules={[{ required: true, message: '请输入您的名字！' }]}
                            >
                                <Input />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label='姓'
                                name='lastName'
                                rules={[{ required: true, message: '请输入您的姓氏！' }]}
                            >
                                <Input />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item
                        label='邮箱'
                        name='email'
                        rules={[
                            { required: true, message: '请输入您的电子邮箱！' },
                            { type: 'email', message: '请输入有效的电子邮箱！' },
                        ]}
                    >
                        <Input disabled />
                    </Form.Item>
                    <Form.Item
                        label='用户名'
                        name='username'
                        rules={[{ required: true, message: '请输入您的用户名！' }]}
                    >
                        <Input disabled />
                    </Form.Item>

                    <Form.Item>
                        <Row justify='end'>
                            <Button
                                type='primary'
                                htmlType='submit'
                            >
                                保存修改
                            </Button>
                        </Row>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
}

export default React.memo(ProfileContent);
