# Copyright (C) 2018-2022 Intel Corporation
#
# SPDX-License-Identifier: MIT

from functools import update_wrapper

__plugins = {}


def add_plugin(name, function, order, exc_ok=False):
    if order not in ["before", "after"]:
        raise Exception("顺序只能是“之前”或“之后”。 {}.".format(order))

    if not callable(function):
        raise Exception("'function' 参数应为可调用元素")

    if not isinstance(name, str):
        raise Exception("'name'参数必须是字符串 {}.".format(type(name)))

    if name not in __plugins:
        __plugins[name] = {"before": [], "after": []}

    if function in __plugins[name][order]:
        raise Exception("插件已附加")

    __plugins[name][order].append(function)

    function.exc_ok = exc_ok


def remove_plugin(name, function):
    if name in __plugins:
        if function in __plugins[name]["before"]:
            __plugins[name]["before"].remove(function)
            del function.exc_ok
        if function in __plugins[name]["after"]:
            __plugins[name]["after"].remove(function)
            del function.exc_ok


def plugin_decorator(function_to_decorate):
    name = function_to_decorate.__name__

    def function_wrapper(*args, **kwargs):
        if name in __plugins:
            for wrapper in __plugins[name]["before"]:
                try:
                    wrapper(*args, **kwargs)
                except Exception as ex:
                    if not wrapper.exc_ok:
                        raise ex

        result = function_to_decorate(*args, **kwargs)

        if name in __plugins:
            for wrapper in __plugins[name]["after"]:
                try:
                    wrapper(*args, **kwargs)
                except Exception as ex:
                    if not wrapper.exc_ok:
                        raise ex

        return result

    # Copy meta info about wrapped function to wrapper function
    update_wrapper(function_wrapper, function_to_decorate)
    return function_wrapper
