// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';
import Result from 'antd/lib/result';

export const JobNotFoundComponent = React.memo((): JSX.Element => (
    <Result
        className='cvat-not-found'
        status='404'
        title='抱歉，未找到该任务。'
        subTitle='请务必确认您试图获取的信息确实存在且您有权访问。'
    />
));

export const TaskNotFoundComponent = React.memo((): JSX.Element => (
    <Result
        className='cvat-not-found'
        status='404'
        title='在获取任务过程中出了问题'
        subTitle='请务必确认您试图获取的信息确实存在且您有权访问。'
    />
));

export const ProjectNotFoundComponent = React.memo((): JSX.Element => (
    <Result
        className='cvat-not-found'
        status='404'
        title='在获取项目过程中出了问题'
        subTitle='请务必确认您请求的对象确实存在，且您拥有相应的权限。'
    />
));

export const CloudStorageNotFoundComponent = React.memo((): JSX.Element => (
    <Result
        className='cvat-not-found'
        status='404'
        title='抱歉，未找到您请求的云存储空间。'
        subTitle='请务必确认您请求的对象确实存在，且您拥有相应的权限。'
    />
));
